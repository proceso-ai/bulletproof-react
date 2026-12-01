/**
 * @fake stand-in
 * @feature kudos
 * @for GET /kudos
 * @why Kudos have no table or API yet.
 * @contract { data: Kudos[] newest first, meta: { page, total, totalPages } }, 10 per page, own team only
 * @screens /app/kudos
 */
import { env } from '../../../src/config/env';
import { kudosListResponseSchema } from '../../../src/types/kudos';
import { allKudos, session } from '../../data/kudos';
import { standIn } from '../../fake';

export const handlers = [
  standIn(
    'get',
    `${env.API_URL}/kudos`,
    kudosListResponseSchema,
    async ({ url }) => {
      const { present } = await session();
      const page = Number(url.searchParams.get('page') || 1);
      const kudos = allKudos();
      return {
        data: kudos.slice((page - 1) * 10, page * 10).map(present),
        meta: {
          page,
          total: kudos.length,
          totalPages: Math.ceil(kudos.length / 10),
        },
      };
    },
  ),
];
