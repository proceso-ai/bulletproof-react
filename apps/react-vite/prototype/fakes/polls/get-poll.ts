/**
 * @fake stand-in
 * @feature polls
 * @for GET /api/polls/:pollId
 * @why Polls have no table or API yet.
 * @contract { data: Poll } with the same Poll as GET /api/polls; 404 when there is no such poll
 * @screens /app/polls/:pollId
 */
import { env } from '../../../src/config/env';
import { pollResponseSchema } from '../../../src/types/api';
import { notFound, standIn } from '../../fake';

import { polls } from './get-polls';

export const handlers = [
  standIn(
    'get',
    `${env.API_URL}/polls/:pollId`,
    pollResponseSchema,
    ({ params }) => {
      const poll = polls.find((item) => item.id === params.pollId);

      return poll ? { data: poll } : notFound('Poll');
    },
  ),
];
