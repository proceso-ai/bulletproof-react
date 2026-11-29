import { Spinner } from '@/components/ui/spinner';

import { usePoll } from '../api/get-poll';

import { PollLoadError } from './poll-load-error';
import { PollView } from './poll-view';

// a poll shown on top of the list, by the drawer and the dialog
export const PollDetails = ({ pollId }: { pollId: string }) => {
  const pollQuery = usePoll({ pollId });

  if (pollQuery.isLoading) {
    return (
      <div className="flex h-48 w-full items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  const poll = pollQuery.data?.data;

  if (!poll) {
    return (
      <PollLoadError
        message="This poll could not be loaded."
        onRetry={() => pollQuery.refetch()}
      />
    );
  }

  return <PollView poll={poll} />;
};
