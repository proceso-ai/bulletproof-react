import { useQueryClient } from '@tanstack/react-query';
import { useSearchParams } from 'react-router';

import { Button } from '@/components/ui/button';
import { Link } from '@/components/ui/link';
import { Spinner } from '@/components/ui/spinner';
import { Table } from '@/components/ui/table';
import { paths } from '@/config/paths';
import { useVariant } from '@/lib/variant';
import { formatDate } from '@/utils/format';

import { getPollQueryOptions } from '../api/get-poll';
import { usePolls } from '../api/get-polls';
import { countVotes } from '../utils/count-votes';
import { isPollOpen } from '../utils/is-poll-open';

import { PollDialog } from './poll-dialog';
import { PollDrawer } from './poll-drawer';
import { PollLoadError } from './poll-load-error';

export const PollsList = () => {
  const [searchParams] = useSearchParams();

  const pollsQuery = usePolls({
    page: +(searchParams.get('page') || 1),
  });
  const queryClient = useQueryClient();
  const variant = useVariant(
    'variant-poll-open-a',
    'variant-poll-open-b',
    'variant-poll-open-c',
  );

  if (pollsQuery.isLoading) {
    return (
      <div className="flex h-48 w-full items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  const polls = pollsQuery.data?.data;
  const meta = pollsQuery.data?.meta;

  if (!polls) {
    return (
      <PollLoadError
        message="Polls could not be loaded."
        onRetry={() => pollsQuery.refetch()}
      />
    );
  }

  const table = (
    <Table
      data={polls}
      columns={[
        {
          title: 'Question',
          field: 'question',
          Cell({ entry: { question, closesAt } }) {
            return (
              <span className="flex items-center gap-2">
                {question}
                {isPollOpen(closesAt) && (
                  <span className="shrink-0 rounded-full border bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
                    Open
                  </span>
                )}
              </span>
            );
          },
        },
        {
          title: 'Author',
          field: 'author',
          Cell({ entry: { author } }) {
            return (
              <span>
                {author.firstName} {author.lastName}
              </span>
            );
          },
        },
        {
          title: 'Closes On',
          field: 'closesAt',
          Cell({ entry: { closesAt } }) {
            return <span>{formatDate(closesAt)}</span>;
          },
        },
        {
          title: 'Votes',
          field: 'options',
          Cell({ entry: { options } }) {
            return <span className="font-bold">{countVotes(options)}</span>;
          },
        },
        {
          title: '',
          field: 'id',
          Cell({ entry: { id, question } }) {
            // Prefetch the poll when the user hovers over View
            const prefetch = () => {
              queryClient.prefetchQuery(getPollQueryOptions(id));
            };

            if (variant === 'variant-poll-open-a') {
              return (
                <Link onMouseEnter={prefetch} to={paths.app.poll.getHref(id)}>
                  View
                </Link>
              );
            }

            const PollOverlay =
              variant === 'variant-poll-open-b' ? PollDrawer : PollDialog;

            return (
              <PollOverlay
                pollId={id}
                question={question}
                trigger={
                  <Button
                    variant="link"
                    className="-mx-2 h-auto p-0 font-normal text-muted-foreground hover:text-foreground hover:no-underline"
                    onMouseEnter={prefetch}
                  >
                    View
                  </Button>
                }
              />
            );
          },
        },
      ]}
      pagination={
        meta && {
          totalPages: meta.totalPages,
          currentPage: meta.page,
          rootUrl: '',
        }
      }
    />
  );

  return <div data-variant={variant}>{table}</div>;
};
