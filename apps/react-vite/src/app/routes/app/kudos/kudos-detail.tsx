import { QueryClient } from '@tanstack/react-query';
import { useParams, LoaderFunctionArgs } from 'react-router';

import { ContentLayout } from '@/components/layouts';
import { Link } from '@/components/ui/link';
import { Spinner } from '@/components/ui/spinner';
import { paths } from '@/config/paths';
import { getKudosQueryOptions, useKudos } from '@/features/kudos/api/get-kudos';
import { KudosLoadError } from '@/features/kudos/components/kudos-load-error';
import { KudosView } from '@/features/kudos/components/kudos-view';

export const clientLoader =
  (queryClient: QueryClient) =>
  async ({ params }: LoaderFunctionArgs) => {
    const kudosId = params.kudosId as string;

    // prefetch never throws, so the page can show its own error state
    await queryClient.prefetchQuery(getKudosQueryOptions(kudosId));

    return null;
  };

const KudosDetailRoute = () => {
  const params = useParams();
  const kudosId = params.kudosId as string;
  const kudosQuery = useKudos({ kudosId });

  if (kudosQuery.isLoading) {
    return (
      <div className="flex h-48 w-full items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  const kudos = kudosQuery.data?.data;

  if (!kudos) {
    return (
      <ContentLayout title="Kudos">
        <KudosLoadError
          message="This kudos could not be loaded."
          onRetry={() => kudosQuery.refetch()}
        />
        <div className="mt-4">
          <Link to={paths.app.kudos.getHref()}>Back to Kudos</Link>
        </div>
      </ContentLayout>
    );
  }

  return (
    <ContentLayout
      title={`Kudos for ${kudos.to.firstName} ${kudos.to.lastName}`}
    >
      <KudosView kudos={kudos} />
    </ContentLayout>
  );
};

export default KudosDetailRoute;
