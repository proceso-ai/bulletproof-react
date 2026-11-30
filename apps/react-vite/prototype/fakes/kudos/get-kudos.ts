/**
 * @fake stand-in
 * @feature kudos
 * @for GET /kudos/:kudosId
 * @why Kudos and cheers have no table or API yet.
 * @contract { data: Kudos & { cheers: Cheer[] oldest first } }, 404 when it is not the team's
 * @screens /app/kudos/:kudosId
 */
import { env } from '../../../src/config/env';
import { kudosResponseSchema } from '../../../src/types/kudos';
import { allKudos, failure, session } from '../../data/kudos';
import { standIn } from '../../fake';

export const handlers = [
  standIn(
    'get',
    `${env.API_URL}/kudos/:kudosId`,
    kudosResponseSchema,
    async ({ params }) => {
      const { present } = await session();
      const kudos = allKudos().find(({ id }) => id === params.kudosId);
      return kudos ? { data: present(kudos) } : failure('Kudos not found', 404);
    },
  ),
];
