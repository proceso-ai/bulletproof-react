import type { RequestHandler } from 'msw';
import { createRoot } from 'react-dom/client';

import { worker } from '../src/testing/mocks/browser';

import { Badge } from './Badge';
import { seedTestUser } from './test-user';

const fakes = import.meta.glob<{ handlers: RequestHandler[] }>(
  ['./fakes/**/*.ts', '!./fakes/**/*.test.ts'],
  { eager: true },
);
const session = import.meta.glob<{ handlers: RequestHandler[] }>(
  './session.ts',
  { eager: true },
);

seedTestUser();
worker.use(
  ...[...Object.values(session), ...Object.values(fakes)].flatMap(
    (fake) => fake.handlers,
  ),
);
const started =
  import.meta.env.VITE_APP_ENABLE_API_MOCKING === 'true'
    ? Promise.resolve()
    : worker.start({ onUnhandledRequest: 'bypass', quiet: true });
started.then(() => {
  createRoot(document.body.appendChild(document.createElement('div'))).render(
    <Badge
      feature={import.meta.env.VITE_PROTOTYPE_FEATURE ?? ''}
      fakes={Object.keys(fakes).length}
    />,
  );
  return import('../src/main');
});
