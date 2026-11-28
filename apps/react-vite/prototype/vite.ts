import { execSync } from 'node:child_process';
import type { Plugin } from 'vite';
import { featureName, prototypeMode, type ModeInput } from './mode';

function branch(env: ModeInput['env']) {
  const fromCi = env.GITHUB_HEAD_REF || env.GITHUB_REF_NAME;
  if (fromCi) return fromCi;
  try {
    return execSync('git branch --show-current', { encoding: 'utf8' }).trim();
  } catch {
    return '';
  }
}

export function prototype(input: ModeInput): Plugin[] {
  if (!prototypeMode(input)) return [];
  const feature = featureName(branch(input.env));
  return [
    {
      name: 'prototype-mode',
      config: () => ({
        define: {
          'import.meta.env.VITE_PROTOTYPE_FEATURE': JSON.stringify(feature),
        },
      }),
      transformIndexHtml: {
        order: 'pre',
        handler: (html) => html.replace('/src/main.tsx', '/prototype/main.tsx'),
      },
    },
  ];
}
