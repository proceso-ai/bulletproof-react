// Screenshots of the running preview for checkpoint, variants and handover: system Chrome, headless, over DevTools.
// With signIn "supabase" or "form" in protolane.config.json, signs in as PROTOTYPE_EMAIL / PROTOTYPE_PASSWORD from the app's
// env file ("form": through the app's own page at signInPath, never registering); credentials are never printed. Throws an Error with one plain sentence when Chrome is missing or does not start.
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { appDir, config } from "./config.mjs";
import { setTimeout as sleep } from "node:timers/promises";

const chromes = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
];

function envFile() {
  const file = join(appDir, config.env);
  const text = existsSync(file) ? readFileSync(file, "utf8") : "";
  return (key) =>
    process.env[key] ??
    text.match(new RegExp(`^${key}=(.*)$`, "m"))?.[1]?.trim();
}

async function session() {
  if (config.signIn !== "supabase") return null;
  const env = envFile();
  const [url, key, email, password] = [
    "VITE_SUPABASE_URL",
    "VITE_SUPABASE_PUBLISHABLE_KEY",
    "PROTOTYPE_EMAIL",
    "PROTOTYPE_PASSWORD",
  ].map(env);
  if (!url || !key || !email || !password) return null;
  const response = await fetch(`${url}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: { apikey: key, "content-type": "application/json" },
    body: JSON.stringify({ email, password }),
  }).catch(() => null);
  if (!response?.ok) return null;
  return {
    storageKey: `sb-${new URL(url).hostname.split(".")[0]}-auth-token`,
    value: JSON.stringify(await response.json()),
  };
}

function formCredentials() {
  if (config.signIn !== "form") return null;
  const env = envFile();
  const [email, password] = ["PROTOTYPE_EMAIL", "PROTOTYPE_PASSWORD"].map(env);
  return email && password ? { email, password } : null;
}

const fillAndSubmit = ({ email, password }) => `(() => {
  const set = (el, value) => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, value);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  };
  const secret = document.querySelector('input[type=password]');
  const login = secret?.form?.querySelector('input[type=email], input[name*=email i], input[name*=user i], input[type=text]');
  if (!secret || !login) return false;
  set(login, ${JSON.stringify(email)});
  set(secret, ${JSON.stringify(password)});
  secret.form.requestSubmit();
  return true;
})()`;

export async function openBrowser() {
  const chrome = chromes.find((path) => path && existsSync(path));
  if (!chrome)
    throw new Error(
      "Screenshots need Google Chrome on this computer; setup installs it.",
    );
  const profile = mkdtempSync(join(tmpdir(), "protolane-capture-"));
  const child = spawn(
    chrome,
    [
      "--headless=new",
      "--remote-debugging-port=0",
      `--user-data-dir=${profile}`,
      "--no-first-run",
      "--hide-scrollbars",
      "about:blank",
    ],
    {
      stdio: "ignore",
    },
  );
  const exited = new Promise((resolve) => child.once("exit", resolve));
  const kill = () => child.kill();
  process.once("exit", kill);
  const quit = async () => {
    kill();
    await exited;
    rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
  };

  const portFile = join(profile, "DevToolsActivePort");
  for (let i = 0; i < 100 && !existsSync(portFile); i++) await sleep(100);
  if (!existsSync(portFile)) {
    await quit();
    throw new Error("Chrome did not start, so no screenshots were taken.");
  }
  const port = readFileSync(portFile, "utf8").split("\n")[0];
  const targets = await (
    await fetch(`http://127.0.0.1:${port}/json/list`)
  ).json();
  const socket = new WebSocket(
    targets.find((t) => t.type === "page").webSocketDebuggerUrl,
  );
  await new Promise((resolve, reject) => {
    socket.onopen = resolve;
    socket.onerror = reject;
  });

  let next = 0;
  const pending = new Map();
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    const settle = pending.get(message.id);
    if (!settle) return;
    pending.delete(message.id);
    settle(message);
  };
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++next;
      pending.set(id, (m) =>
        m.error ? reject(new Error(m.error.message)) : resolve(m.result),
      );
      socket.send(JSON.stringify({ id, method, params }));
    });
  const evaluate = async (expression) =>
    (
      await send("Runtime.evaluate", {
        expression,
        awaitPromise: true,
        returnByValue: true,
      })
    ).result.value;
  const viewport = (width, height) =>
    send("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: false,
    });

  await send("Page.enable");
  await send("Runtime.enable");
  await viewport(1440, 900);
  const signIn = await session();
  const form = formCredentials();
  let formSignedIn = false;
  let formTried = false;
  if (signIn)
    await send("Page.addScriptToEvaluateOnNewDocument", {
      source: `localStorage.setItem(${JSON.stringify(signIn.storageKey)}, ${JSON.stringify(signIn.value)});`,
    });

  async function settled() {
    for (let i = 0; i < 60; i++) {
      if (
        await evaluate(
          `document.readyState === 'complete' && document.body.innerText.trim().length > 0`,
        )
      )
        break;
      await sleep(250);
    }
    await sleep(1500);
  }
  async function signInByForm(url) {
    const page = new URL(config.signInPath ?? "/login", url);
    await send("Page.navigate", { url: page.href });
    await settled();
    if (!(await evaluate(fillAndSubmit(form)))) return false;
    for (let i = 0; i < 40; i++) {
      await sleep(250);
      if ((await evaluate("location.pathname")) !== page.pathname) return true;
    }
    return false;
  }
  const png = async () =>
    Buffer.from(
      (await send("Page.captureScreenshot", { format: "png" })).data,
      "base64",
    );

  return {
    get signedIn() {
      return !!signIn || formSignedIn;
    },
    async shot(url, { click } = {}) {
      if (form && !formTried) {
        formTried = true;
        formSignedIn = await signInByForm(url);
      }
      await send("Page.navigate", { url });
      await settled();
      if (click) {
        await evaluate(
          `document.querySelector(${JSON.stringify(click)})?.click()`,
        );
        await sleep(1000);
      }
      return png();
    },
    async sideBySide(shots) {
      const width = 720;
      const figures = shots
        .map(
          ({ label, image }) =>
            `<figure><figcaption>${label}</figcaption><img width="${width}" src="data:image/png;base64,${image.toString("base64")}"></figure>`,
        )
        .join("");
      await viewport(shots.length * (width + 32) + 32, 560);
      await send("Page.navigate", { url: "about:blank" });
      const { frameTree } = await send("Page.getFrameTree");
      await send("Page.setDocumentContent", {
        frameId: frameTree.frame.id,
        html: `<body style="margin:0;padding:16px;display:flex;gap:32px;background:white;font:600 20px system-ui">${figures}</body>
          <style>figure{margin:0}figcaption{margin:8px 0 12px}img{border:1px solid silver;border-radius:8px}</style>`,
      });
      await sleep(500);
      const image = await png();
      await viewport(1440, 900);
      return image;
    },
    close: quit,
  };
}
