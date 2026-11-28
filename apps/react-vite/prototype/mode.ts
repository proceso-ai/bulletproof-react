export type ModeInput = {
  command: 'serve' | 'build';
  env: Record<string, string | undefined>;
};

export function prototypeMode({ command, env }: ModeInput): boolean {
  if (env.VERCEL_ENV === 'production') return false;
  if (env.PROTOTYPE === 'on' || env.PROTOTYPE === 'off')
    return env.PROTOTYPE === 'on';
  return command === 'serve' || env.VERCEL_ENV === 'preview';
}

export const featureName = (branch: string) =>
  branch.split('/').pop() || branch;
