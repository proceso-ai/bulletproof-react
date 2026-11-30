import { QueryClient } from '@tanstack/react-query';
import { LoaderFunctionArgs } from 'react-router';

import { ContentLayout } from '@/components/layouts';
import { getKudosListQueryOptions } from '@/features/kudos/api/get-kudos-list';
import { CreateKudos } from '@/features/kudos/components/create-kudos';
import { KudosList } from '@/features/kudos/components/kudos-list';

export const clientLoader =
  (queryClient: QueryClient) =>
  async ({ request }: LoaderFunctionArgs) => {
    const url = new URL(request.url);

    const page = Number(url.searchParams.get('page') || 1);

    // prefetch never throws, so the list can show its own error state
    await queryClient.prefetchQuery(getKudosListQueryOptions({ page }));

    return null;
  };

const KudosRoute = () => {
  return (
    <ContentLayout title="Kudos">
      <div className="flex justify-end">
        <CreateKudos />
      </div>
      <div className="mt-4">
        <KudosList />
      </div>
    </ContentLayout>
  );
};

export default KudosRoute;
