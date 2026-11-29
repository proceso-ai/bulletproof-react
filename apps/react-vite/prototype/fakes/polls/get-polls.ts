/**
 * @fake stand-in
 * @feature polls
 * @for GET /api/polls
 * @why Polls have no table or API yet.
 * @contract { data: Poll[] (newest first, 10 per page); meta: { page, total, totalPages } } where Poll { id; createdAt: ms; question; closesAt: ms; author: { id, firstName, lastName }; options: { id, label, votes: integer }[] }
 * @screens /app/polls
 */
import { env } from '../../../src/config/env';
import { Poll, pollsResponseSchema } from '../../../src/types/api';
import { standIn } from '../../fake';

const priya = { id: 'person-1', firstName: 'Priya', lastName: 'Raman' };
const marcus = { id: 'person-2', firstName: 'Marcus', lastName: 'Okafor' };
const hannah = { id: 'person-3', firstName: 'Hannah', lastName: 'Lindqvist' };
const diego = { id: 'person-4', firstName: 'Diego', lastName: 'Herrera' };
const mei = { id: 'person-5', firstName: 'Mei', lastName: 'Tanaka' };
const tom = { id: 'person-6', firstName: 'Tom', lastName: 'Whitaker' };

// dates are relative to today, so some polls are always open and some closed
const daysFromNow = (days: number, hour: number) =>
  new Date(Date.now() + days * 24 * 60 * 60 * 1000).setHours(hour, 0, 0, 0);

const poll = (
  number: number,
  question: string,
  author: Poll['author'],
  createdDaysAgo: number,
  closesInDays: number,
  options: [label: string, votes: number][],
): Poll => ({
  id: `poll-${number}`,
  createdAt: daysFromNow(-createdDaysAgo, 9),
  question,
  closesAt: daysFromNow(closesInDays, 17),
  author,
  options: options.map(([label, votes], index) => ({
    id: `poll-${number}-option-${index + 1}`,
    label,
    votes,
  })),
});

// newest first
export const polls: Poll[] = [
  poll(14, 'Which day should we hold the sprint retro?', priya, 1, 5, [
    ['Tuesday afternoon', 0],
    ['Thursday morning', 0],
    ['Friday morning', 0],
  ]),
  poll(13, 'Where should we have the end-of-year lunch?', hannah, 2, 6, [
    ['The Italian place on King Street', 7],
    ['Rooftop barbecue at the office', 9],
    ['Thai banquet near the station', 4],
  ]),
  poll(12, 'Which two days should we all be in the office?', marcus, 3, 4, [
    ['Monday and Wednesday', 5],
    ['Tuesday and Thursday', 12],
    ['Wednesday and Thursday', 3],
  ]),
  poll(11, 'What time should daily stand-up start?', diego, 4, 1, [
    ['9:00 AM', 4],
    ['9:30 AM', 11],
    ['10:00 AM', 6],
    ['Post updates in chat instead', 2],
  ]),
  poll(10, 'What should the next tech talk cover?', mei, 6, 8, [
    ['Testing strategy for the web app', 6],
    ['How our deploy pipeline works', 8],
    ['Accessibility basics', 5],
  ]),
  poll(9, 'Should we keep meeting-free Friday afternoons?', tom, 9, -2, [
    ['Keep it', 18],
    ['Move it to Wednesday', 3],
    ['Drop it', 1],
  ]),
  poll(8, 'Which charity should we support this year?', hannah, 13, -5, [
    ['Local food bank', 11],
    ['Youth coding club', 8],
    ['Wildlife rescue', 4],
  ]),
  poll(7, 'How quickly should code reviews be picked up?', marcus, 17, -10, [
    ['Within four working hours', 6],
    ['Within one working day', 13],
    ['Within two working days', 2],
  ]),
  poll(6, 'What should we name the new meeting room?', diego, 22, -15, [
    ['Banksia', 9],
    ['Wattle', 5],
    ['Jacaranda', 7],
  ]),
  poll(5, 'When should we hold quarterly planning?', priya, 27, -20, [
    ['First week of January', 3],
    ['Second week of January', 14],
    ['Third week of January', 5],
  ]),
  poll(4, 'Which snacks should we restock in the kitchen?', mei, 33, -26, [
    ['Fresh fruit', 12],
    ['Nuts and trail mix', 6],
    ['Chocolate', 4],
  ]),
  poll(3, 'Do we want a team offsite in autumn?', tom, 41, -34, [
    ['Yes, two days away', 10],
    ['Yes, one day in town', 9],
    ['Not this year', 2],
  ]),
  poll(2, 'How should we lay out the project board?', marcus, 48, -41, [
    ['Columns by status', 15],
    ['Swimlanes by person', 4],
  ]),
  poll(1, 'Should demos move to every second week?', priya, 55, -48, [
    ['Yes, every second week', 8],
    ['No, keep them weekly', 12],
  ]),
];

const pageSize = 10;

export const handlers = [
  standIn('get', `${env.API_URL}/polls`, pollsResponseSchema, ({ url }) => {
    const page = Number(url.searchParams.get('page') || 1);

    return {
      data: polls.slice(pageSize * (page - 1), pageSize * page),
      meta: {
        page,
        total: polls.length,
        totalPages: Math.ceil(polls.length / pageSize),
      },
    };
  }),
];
