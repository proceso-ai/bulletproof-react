import { QueryClient } from '@tanstack/react-query';
import { LoaderFunctionArgs, useParams } from 'react-router';

import { ContentLayout } from '@/components/layouts';
import { Spinner } from '@/components/ui/spinner';
import { getPollQueryOptions, usePoll } from '@/features/polls/api/get-poll';
import { PollLoadError } from '@/features/polls/components/poll-load-error';
import { PollView } from '@/features/polls/components/poll-view';

export const clientLoader =
  (queryClient: QueryClient) =>
  async ({ params }: LoaderFunctionArgs) => {
    const pollId = params.pollId as string;

    // prefetch, so a failed request reaches the page's own error state
    await queryClient.prefetchQuery(getPollQueryOptions(pollId));

    return null;
  };

const PollRoute = () => {
  const params = useParams();
  const pollId = params.pollId as string;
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
      <ContentLayout title="Poll">
        <PollLoadError
          message="This poll could not be loaded."
          onRetry={() => pollQuery.refetch()}
        />
      </ContentLayout>
    );
  }

  return (
    <ContentLayout title={poll.question}>
      <PollView poll={poll} />
    </ContentLayout>
  );
};

export default PollRoute;
