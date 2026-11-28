/**
 * @fake stand-in
 * @feature announcements
 * @for GET /announcements
 * @why Announcements have no table or API yet.
 * @contract { data: Announcement[]; meta: { page, total, totalPages } }, 10 per page, pinned first, then newest; Announcement { id; createdAt; publishedAt; title; body: markdown; pinned: boolean; team: { id, name } | null (null = everyone); author: { id, firstName, lastName } }
 * @screens /app/announcements
 */
import { delay } from 'msw';

import { env } from '@/config/env';
import {
  Announcement,
  announcementsResponseSchema,
} from '@/types/announcement';

import { standIn } from '../../fake';

const teams = {
  engineering: { id: 'team-engineering', name: 'Engineering' },
  product: { id: 'team-product', name: 'Product' },
  support: { id: 'team-support', name: 'Customer Support' },
  sales: { id: 'team-sales', name: 'Sales' },
};

const authors = {
  priya: { id: 'user-priya', firstName: 'Priya', lastName: 'Raman' },
  marcus: { id: 'user-marcus', firstName: 'Marcus', lastName: 'Bell' },
  elena: { id: 'user-elena', firstName: 'Elena', lastName: 'Sorensen' },
  tom: { id: 'user-tom', firstName: 'Tom', lastName: 'Okafor' },
  grace: { id: 'user-grace', firstName: 'Grace', lastName: 'Liu' },
};

type Entry = Pick<Announcement, 'id' | 'title' | 'body' | 'team' | 'author'> & {
  published: string;
  pinned?: boolean;
};

const entries: Entry[] = [
  {
    id: 'ann-holiday-closure',
    title: 'Office closed 25 December to 1 January',
    published: '2026-11-23T09:00:00',
    pinned: true,
    team: null,
    author: authors.elena,
    body: 'The office is closed from **Friday 25 December** and reopens on **Monday 4 January**.\n\n- Enter your leave by 11 December.\n- Customer Support runs a reduced roster, shared separately.\n- Building access cards will not work during the closure.',
  },
  {
    id: 'ann-security-training',
    title: 'Security training is due by 11 December',
    published: '2026-11-16T14:30:00',
    pinned: true,
    team: null,
    author: authors.marcus,
    body: 'Everyone needs to finish the annual security training by **11 December**. It takes about 30 minutes.\n\nIf you joined after 1 October you have already done it as part of onboarding.',
  },
  {
    id: 'ann-support-roster',
    title: 'Holiday support roster is open for sign-up',
    published: '2026-11-26T11:15:00',
    team: teams.support,
    author: authors.grace,
    body: 'We need two people per day between 28 and 31 December.\n\nAdd your name to the days you can cover by **4 December**. Any gaps left after that will be assigned in turn.',
  },
  {
    id: 'ann-release-freeze',
    title: 'Release freeze starts 18 December',
    published: '2026-11-25T16:05:00',
    team: teams.engineering,
    author: authors.marcus,
    body: 'No production releases from **18 December** until **5 January**.\n\nUrgent fixes need sign-off from the on-call lead. Plan to have your last changes merged by 16 December.',
  },
  {
    id: 'ann-q1-planning',
    title: 'Q1 planning: send your proposals by 4 December',
    published: '2026-11-20T10:00:00',
    team: teams.product,
    author: authors.priya,
    body: 'Planning for January to March starts now. Each proposal should fit on one page:\n\n1. The problem\n2. Who it affects\n3. How we will know it worked',
  },
  {
    id: 'ann-expenses',
    title: 'New expense limits from 1 December',
    published: '2026-11-18T08:45:00',
    team: null,
    author: authors.elena,
    body: 'From 1 December, meals while travelling are capped per day and any purchase over the limit needs approval **before** you buy.\n\nClaims for November follow the old rules.',
  },
  {
    id: 'ann-pricing-sheet',
    title: 'Updated pricing sheet for renewals',
    published: '2026-11-12T13:20:00',
    team: teams.sales,
    author: authors.tom,
    body: 'Use the new pricing sheet for every renewal quoted from today. Quotes already sent stay valid for 30 days.',
  },
  {
    id: 'ann-on-call',
    title: 'On-call handover moves to Tuesdays',
    published: '2026-11-10T09:30:00',
    team: teams.engineering,
    author: authors.marcus,
    body: 'From next week, on-call hands over on **Tuesday at 10:00** instead of Monday, so a Monday public holiday no longer lands on a handover day.',
  },
  {
    id: 'ann-help-centre',
    title: 'Help centre articles moved to a new layout',
    published: '2026-11-05T15:00:00',
    team: teams.support,
    author: authors.grace,
    body: 'Old links still work. If you spot an article with broken images, send your team lead the title.',
  },
  {
    id: 'ann-all-hands',
    title: 'All-hands on 3 December at 2:00 PM',
    published: '2026-11-04T12:00:00',
    team: null,
    author: authors.priya,
    body: 'Agenda: results for the year so far, plans for Q1 and open questions. Send your questions ahead of time if you would rather not ask live.',
  },
  {
    id: 'ann-research-sessions',
    title: 'Join a customer research session',
    published: '2026-10-29T10:40:00',
    team: teams.product,
    author: authors.priya,
    body: 'We have six sessions booked. Observers are welcome: pick one slot and stay muted until the final ten minutes.',
  },
  {
    id: 'ann-demo-script',
    title: 'New demo script for first calls',
    published: '2026-10-22T09:10:00',
    team: teams.sales,
    author: authors.tom,
    body: 'The new script opens with the customer problem and moves the product tour to the second half. Try it on your next three calls and share what worked.',
  },
  {
    id: 'ann-wifi',
    title: 'Office Wi-Fi password changes Friday',
    published: '2026-10-14T17:00:00',
    team: null,
    author: authors.elena,
    body: 'The password changes on Friday morning. The new one will be on the noticeboard at reception.',
  },
  {
    id: 'ann-escalations',
    title: 'Escalations now go through one queue',
    published: '2026-10-07T11:50:00',
    team: teams.support,
    author: authors.grace,
    body: 'Send every escalation to the escalations queue, not to individual engineers. The on-call lead picks it up within one working day.',
  },
];

export const announcements: Announcement[] = entries.map(
  ({ published, pinned = false, ...entry }) => ({
    ...entry,
    pinned,
    createdAt: new Date(published).getTime(),
    publishedAt: new Date(published).getTime(),
  }),
);

const PAGE_SIZE = 10;

export const handlers = [
  standIn(
    'get',
    `${env.API_URL}/announcements`,
    announcementsResponseSchema,
    async ({ url }) => {
      await delay();
      const page = Number(url.searchParams.get('page') || 1);
      const sorted = [...announcements].sort(
        (a, b) =>
          Number(b.pinned) - Number(a.pinned) || b.publishedAt - a.publishedAt,
      );
      return {
        data: sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
        meta: {
          page,
          total: sorted.length,
          totalPages: Math.ceil(sorted.length / PAGE_SIZE),
        },
      };
    },
  ),
];
