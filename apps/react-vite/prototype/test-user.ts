import { hash } from '../src/testing/mocks/utils';

export const testUser = {
  email: 'designer@example.test',
  password: 'prototype-only',
};

const teamId = 'prototype-team';

type Stored = { id: string; email?: string };

export function seedTestUser() {
  const data = JSON.parse(window.localStorage.getItem('msw-db') || '{}');
  const createdAt = Date.now();
  if (!data.team?.some((team: Stored) => team.id === teamId)) {
    data.team = [
      ...(data.team ?? []),
      { id: teamId, name: 'Prototype', description: '', createdAt },
    ];
  }
  if (!data.user?.some((user: Stored) => user.email === testUser.email)) {
    data.user = [
      ...(data.user ?? []),
      {
        id: 'prototype-user',
        firstName: 'Test',
        lastName: 'Designer',
        email: testUser.email,
        password: hash(testUser.password),
        teamId,
        role: 'ADMIN',
        bio: '',
        createdAt,
      },
    ];
  }
  window.localStorage.setItem('msw-db', JSON.stringify(data));
}
