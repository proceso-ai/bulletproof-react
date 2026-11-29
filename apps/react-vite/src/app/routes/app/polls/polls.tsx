import { QueryClient } from '@tanstack/react-query';
import { LoaderFunctionArgs } from 'react-router';

import { ContentLayout } from '@/components/layouts';
import { getPollsQueryOptions } from '@/features/polls/api/get-polls';
import { PollsList } from '@/features/polls/components/polls-list';

export const clientLoader =
  (queryClient: QueryClient) =>
  async ({ request }: LoaderFunctionArgs) => {
    const url = new URL(request.url);

    const page = Number(url.searchParams.get('page') || 1);

    // prefetch, so a failed request reaches the list's own error state
    await queryClient.prefetchQuery(getPollsQueryOptions({ page }));

    return null;
  };

const PollsRoute = () => {
  return (
    <ContentLayout title="Polls">
      <PollsList />
    </ContentLayout>
  );
};

export default PollsRoute;
