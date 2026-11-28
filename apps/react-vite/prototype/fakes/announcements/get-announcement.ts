/**
 * @fake stand-in
 * @feature announcements
 * @for GET /announcements/:announcementId
 * @why Announcements have no table or API yet.
 * @contract { data: Announcement }, 404 { message } when it does not exist; Announcement as in GET /announcements
 * @screens /app/announcements
 */
import { delay } from 'msw';

import { env } from '@/config/env';
import { announcementResponseSchema } from '@/types/announcement';

import { standIn } from '../../fake';

import { announcements } from './list-announcements';

export const handlers = [
  standIn(
    'get',
    `${env.API_URL}/announcements/:announcementId`,
    announcementResponseSchema,
    async ({ params }) => {
      await delay();
      const announcement = announcements.find(
        ({ id }) => id === params.announcementId,
      );
      return announcement
        ? { data: announcement }
        : Response.json(
            { message: 'Announcement not found' },
            { status: 404 },
          );
    },
  ),
];
