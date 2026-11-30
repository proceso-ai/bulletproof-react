/**
 * @fake stand-in
 * @feature kudos
 * @for GET /kudos-recipients
 * @why The prototype team has no teammates to thank. The real GET /users may be enough instead.
 * @contract { data: KudosPerson[] }, the team without the signed-in user
 * @screens /app/kudos
 */
import { env } from '../../../src/config/env';
import { kudosRecipientsResponseSchema } from '../../../src/types/kudos';
import { session } from '../../data/kudos';
import { standIn } from '../../fake';

export const handlers = [
  standIn(
    'get',
    `${env.API_URL}/kudos-recipients`,
    kudosRecipientsResponseSchema,
    async () => {
      const { recipients } = await session();
      return { data: recipients };
    },
  ),
];
