// Made-up kudos shared by the kudos fakes. Kept in memory: a reload starts over.
import { delay } from 'msw';

import { db } from '../../src/testing/mocks/db';
import { requireAuth } from '../../src/testing/mocks/utils';
import type { KudosPerson, KudosResponse } from '../../src/types/kudos';

// stands for whoever is signed in, so some kudos are to and from them
const ME = 'me';

const teammates: KudosPerson[] = [
  { id: 'priya', firstName: 'Priya', lastName: 'Raman' },
  { id: 'marcus', firstName: 'Marcus', lastName: 'Bell' },
  { id: 'sofia', firstName: 'Sofia', lastName: 'Alvarez' },
  { id: 'tom', firstName: 'Tom', lastName: 'Okafor' },
  { id: 'hannah', firstName: 'Hannah', lastName: 'Lindqvist' },
  { id: 'daniel', firstName: 'Daniel', lastName: 'Wu' },
  { id: 'amara', firstName: 'Amara', lastName: 'Nwosu' },
  { id: 'lucas', firstName: 'Lucas', lastName: 'Ferreira' },
  { id: 'mei', firstName: 'Mei', lastName: 'Tanaka' },
];

export type StoredKudos = {
  id: string;
  createdAt: number;
  fromId: string;
  toId: string;
  message: string;
  cheers: { userId: string; createdAt: number }[];
};

function workdaysAgo(days: number, hour: number, minute: number) {
  const date = new Date();
  for (let left = days; left > 0; ) {
    date.setDate(date.getDate() - 1);
    if (date.getDay() !== 0 && date.getDay() !== 6) left -= 1;
  }
  date.setHours(hour, minute, 0, 0);
  return date.getTime();
}

// cheers are listed as "who:minutes after the kudos was sent"
type Seed = [
  daysAgo: number,
  hour: number,
  minute: number,
  fromId: string,
  toId: string,
  message: string,
  cheers: string,
];

const seeds: Seed[] = [
  [1, 16, 42, 'priya', 'marcus', 'Thank you for staying with me on the checkout bug until we found it. I would still be reading logs without you.', 'sofia:6 tom:14 me:31 hannah:55 mei:170'],
  [1, 11, 5, 'sofia', ME, 'Your walkthrough of the new discussion flow was so clear that support has stopped asking me how it works. Thank you!', 'priya:9 amara:22 daniel:48'],
  [2, 15, 18, 'tom', 'hannah', 'Hannah rewrote our onboarding checklist and the two new starters were shipping by their third day.\n\nThat used to take a week and a half. It makes a real difference to everyone who joins after them.', 'priya:4 marcus:12 sofia:18 daniel:35 amara:41 lucas:77 mei:93 me:120'],
  [2, 9, 30, ME, 'daniel', 'Thanks for covering the release while I was out. Everything was calm when I got back and your notes answered every question.', 'hannah:25 tom:64'],
  [3, 17, 2, 'amara', 'lucas', 'The customer interviews you ran this month changed what we are building next. Great questions, and even better listening.', 'sofia:11 priya:30 mei:52 marcus:88'],
  [4, 14, 47, 'daniel', 'mei', 'Mei spotted the contrast problem on the settings page before any customer did. Sharp eyes!', 'amara:16 hannah:29'],
  [4, 10, 12, 'marcus', 'priya', 'Thank you for pairing with me on the database upgrade. You explained every step and never once made me feel slow.', 'tom:8 lucas:45 sofia:61'],
  [5, 16, 5, 'hannah', 'sofia', 'For turning a tense planning meeting into a useful one. Asking what we would cut first was exactly the right question.', 'daniel:13 amara:19 me:27 tom:44 mei:58 priya:90'],
  [6, 13, 33, 'lucas', 'tom', 'Tom fixed the flaky sign-up test that has been failing our builds for weeks. Quietly heroic.', 'marcus:3 priya:7 daniel:21 hannah:34 amara:50 mei:66 sofia:80'],
  [7, 11, 50, 'mei', 'amara', 'Your help with the pricing page copy was brilliant. Half the words and twice as clear.', 'lucas:40'],
  [8, 15, 25, ME, 'priya', 'Thanks for taking the late call with the Auckland team three days running so the rest of us did not have to.', 'marcus:17 sofia:23 hannah:39 tom:72'],
  [9, 9, 55, 'priya', 'daniel', 'The new error messages are so much friendlier. Thank you for caring about the small things.', 'mei:15 amara:33'],
  [10, 17, 20, 'sofia', 'lucas', 'You dropped everything to help me prepare the demo, and it went really well because of it.', ''],
  [11, 12, 8, 'tom', ME, 'Thanks for the thoughtful code review. I learned more from your comments than from the last course I took.', 'priya:26 daniel:47'],
  [12, 14, 2, 'amara', 'marcus', 'Marcus kept the whole team informed during the outage. Short updates, no panic, and a clear write-up the next morning.', 'priya:5 sofia:9 tom:16 hannah:22 daniel:31 lucas:48 mei:57'],
  [13, 10, 40, 'daniel', 'hannah', 'Thank you for mentoring our intern. They presented with real confidence on Friday and that is down to you.', 'sofia:20 amara:36 me:51'],
  [14, 16, 15, 'hannah', 'mei', 'The icons you drew for the empty screens made me smile. Lovely work.', 'tom:12 lucas:28 priya:46'],
  [15, 9, 18, 'marcus', ME, 'Thank you for noticing I was swamped and taking two tickets off my plate without being asked.', 'amara:30'],
  [16, 15, 44, 'lucas', 'sofia', 'Your summary of the research saved all of us an afternoon of reading.', ''],
  [17, 11, 27, 'mei', 'tom', 'Thanks for patiently setting up my new laptop with me. Everything worked first time.', 'daniel:55'],
  [18, 13, 6, 'priya', 'amara', 'Amara ran the retro with such care that people said the things they had been holding back. We are better for it.', 'marcus:14 sofia:27 hannah:38 daniel:62 mei:84'],
  [19, 16, 58, 'sofia', 'daniel', 'For answering my billing questions with a diagram instead of a wall of text. Perfect.', 'lucas:19 tom:42'],
  [20, 10, 3, 'tom', 'priya', 'Thank you for backing my idea in planning, and then helping me make it much better.', 'hannah:24 me:67'],
];

const store: StoredKudos[] = seeds.map(
  ([daysAgo, hour, minute, fromId, toId, message, cheers], index) => {
    const createdAt = workdaysAgo(daysAgo, hour, minute);
    return {
      id: `kudos-${index + 1}`,
      createdAt,
      fromId,
      toId,
      message,
      cheers: cheers
        .split(' ')
        .filter(Boolean)
        .map((cheer) => {
          const [userId, minutes] = cheer.split(':');
          return { userId, createdAt: createdAt + Number(minutes) * 60_000 };
        }),
    };
  },
);

export const allKudos = () =>
  [...store].sort((a, b) => b.createdAt - a.createdAt);

export const addKudos = (kudos: StoredKudos) => {
  store.push(kudos);
};

export const failure = (message: string, status: number) =>
  Response.json({ message }, { status });

// the signed-in user and the people they can see, or an error answer
export async function session() {
  await delay(500);
  const { user } = requireAuth({});
  if (!user) throw failure('Unauthorized', 401);

  const me: KudosPerson = {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
  };
  const realTeammates: KudosPerson[] = db.user
    .findMany({ where: { teamId: { equals: user.teamId } } })
    .filter(({ id }) => id !== me.id)
    .map(({ id, firstName, lastName }) => ({ id, firstName, lastName }));
  const recipients = [...realTeammates, ...teammates].sort((a, b) =>
    a.firstName.localeCompare(b.firstName),
  );

  const person = (id: string) => {
    if (id === ME || id === me.id) return me;
    const found = recipients.find((recipient) => recipient.id === id);
    return found ?? { id, firstName: 'Former', lastName: 'Teammate' };
  };

  const present = (kudos: StoredKudos): KudosResponse['data'] => ({
    id: kudos.id,
    createdAt: kudos.createdAt,
    teamId: user.teamId,
    from: person(kudos.fromId),
    to: person(kudos.toId),
    message: kudos.message,
    cheerCount: kudos.cheers.length,
    cheers: kudos.cheers.map((cheer) => ({
      id: `${kudos.id}-${cheer.userId}`,
      createdAt: cheer.createdAt,
      user: person(cheer.userId),
    })),
  });

  return { me, recipients, present };
}
