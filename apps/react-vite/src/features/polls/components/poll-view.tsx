import { Poll } from '@/types/api';
import { formatDate } from '@/utils/format';

import { countVotes } from '../utils/count-votes';
import { isPollOpen } from '../utils/is-poll-open';

const voteLabel = (votes: number) =>
  `${votes} ${votes === 1 ? 'vote' : 'votes'}`;

export const PollView = ({ poll }: { poll: Poll }) => {
  const total = countVotes(poll.options);
  const isClosed = !isPollOpen(poll.closesAt);

  return (
    <div>
      <span className="text-xs font-bold">{formatDate(poll.createdAt)}</span>
      <span className="ml-2 text-sm font-bold">
        by {poll.author.firstName} {poll.author.lastName}
      </span>
      <p className="mt-2 text-sm text-muted-foreground">
        {isClosed ? 'Closed on' : 'Closes on'} {formatDate(poll.closesAt)}
      </p>
      <section className="mt-6 rounded-lg border bg-card px-4 py-5 text-card-foreground shadow sm:px-6">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-lg font-semibold">
            {isClosed ? 'Final Results' : 'Results So Far'}
          </h2>
          <span className="text-sm text-muted-foreground">
            {total === 0 ? 'No votes yet' : voteLabel(total)}
          </span>
        </div>
        <ul aria-label="options" className="mt-4 flex flex-col gap-4">
          {poll.options.map((option) => {
            const percent = total
              ? Math.round((option.votes / total) * 100)
              : 0;
            return (
              <li key={option.id}>
                <div className="flex justify-between gap-4 text-sm">
                  <span className="font-medium">{option.label}</span>
                  <span className="shrink-0 text-muted-foreground">
                    {voteLabel(option.votes)} · {percent}%
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className="mt-2 h-2 overflow-hidden rounded-full bg-muted"
                >
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
};
