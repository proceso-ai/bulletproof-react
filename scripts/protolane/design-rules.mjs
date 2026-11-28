// Rules shared by the edit-time hook (edit-guard.mjs) and the CI checks (checks.mjs); scopes come from
// protolane.config.json. docs/protolane/engineers.md → "Checks" says what each one refuses and why.
import { posix } from "node:path";
import { config } from "./config.mjs";

export const tokensFile = config.tokens;
export const inDesignScope = (file) =>
  new RegExp(config.designScope).test(file) && file !== tokensFile;
export const inProductCode = (file) =>
  new RegExp(config.productCode).test(file);

const palette =
  "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const colourUtilities =
  "bg|text|border(?:-[xytrbl])?|ring|ring-offset|outline|fill|stroke|from|via|to|divide|decoration|accent|caret|shadow|placeholder";
const useToken = `use a design token such as ${config.tokenExamples.colour} (${tokensFile})`;
const useScale = `use the spacing scale or a token, such as ${config.tokenExamples.size} (${tokensFile})`;

const rules = [
  {
    rule: "raw colour",
    fix: useToken,
    re: /(?<![&\w])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b/g,
  },
  {
    rule: "raw colour",
    fix: useToken,
    re: /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(/g,
  },
  {
    rule: "raw colour",
    fix: useToken,
    re: new RegExp(
      `\\b(?:${colourUtilities})-(?:(?:${palette})-\\d{2,3}|white|black)\\b`,
      "g",
    ),
  },
  {
    rule: "arbitrary size",
    fix: useScale,
    re: /\b[a-z][\w-]*-\[[^\]\s]*\d[^\]\s]*\]/g,
  },
  {
    rule: "arbitrary size",
    fix: useScale,
    re: /\b\d*\.?\d+(?:px|rem|em|pt|vh|vw)\b/g,
  },
];

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");

function deprecatedImports({ name, from, use }) {
  const named = new RegExp(
    `import\\s+(?:type\\s+)?\\{[^}]*\\b${escape(name)}\\b[^}]*\\}\\s*from\\s*['"]${escape(from)}['"]`,
    "g",
  );
  const direct = new RegExp(`from\\s*['"][^'"]*/${escape(name)}['"]`, "g");
  return [named, direct].map((re) => ({
    rule: "deprecated component",
    fix: `${name} is deprecated; use ${use}`,
    re,
  }));
}

export function violations(text, deprecated = []) {
  const kept = [];
  for (const { rule, fix, re } of [
    ...deprecated.flatMap(deprecatedImports),
    ...rules,
  ]) {
    for (const m of text.matchAll(re)) {
      const [at, end] = [m.index, m.index + m[0].length];
      if (!kept.some((k) => at < k.end && k.at < end))
        kept.push({ at, end, rule, fix, match: m[0] });
    }
  }
  return kept
    .sort((a, b) => a.at - b.at)
    .map(({ at, rule, fix, match }) => ({
      line: text.slice(0, at).split("\n").length,
      rule,
      fix,
      match,
    }));
}

const quarantined = new RegExp(
  `^/?(${escape(config.prototype)}|${escape(posix.basename(config.prototype))})(/|$)`,
);

export function prototypeImports(file, text) {
  const specifiers = text.matchAll(
    /(?:\bfrom|\bimport|\brequire|\bglob)\s*\(?\s*['"]([^'"]+)['"]/g,
  );
  return [...specifiers]
    .map((m) => ({
      line: text.slice(0, m.index).split("\n").length,
      specifier: m[1],
    }))
    .filter(({ specifier }) =>
      quarantined.test(
        specifier.startsWith(".")
          ? posix.join(posix.dirname(file), specifier)
          : specifier,
      ),
    );
}

export const codeowners = (text) =>
  text
    .split("\n")
    .map((line) => line.replace(/#.*/, "").trim())
    .filter(Boolean)
    .map((line) => line.split(/\s+/)[0]);

function ownerPattern(pattern) {
  const anchored =
    pattern.startsWith("/") || pattern.replace(/\/$/, "").includes("/");
  const body = escape(pattern.replace(/^\//, ""))
    .replace(/\\\*\\\*/g, ".*")
    .replace(/\\\*/g, "[^/]*");
  return new RegExp(
    `${anchored ? "^" : "(^|/)"}${body}${pattern.endsWith("/") ? "" : "(/|$)"}`,
  );
}

export const protectedBy = (file, patterns) =>
  patterns.find((p) => ownerPattern(p).test(file));
