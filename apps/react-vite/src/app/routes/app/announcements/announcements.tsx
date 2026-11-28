import { QueryClient } from '@tanstack/react-query';
import { LoaderFunctionArgs } from 'react-router';

import { ContentLayout } from '@/components/layouts';
import { getAnnouncementsQueryOptions } from '@/features/announcements/api/get-announcements';
import { AnnouncementsList } from '@/features/announcements/components/announcements-list';

export const clientLoader =
  (queryClient: QueryClient) =>
  async ({ request }: LoaderFunctionArgs) => {
    const url = new URL(request.url);

    const page = Number(url.searchParams.get('page') || 1);

    // prefetch, so a failed load shows on the page instead of replacing it
    await queryClient.prefetchQuery(getAnnouncementsQueryOptions({ page }));

    return null;
  };

const AnnouncementsRoute = () => {
  return (
    <ContentLayout title="Announcements">
      <AnnouncementsList />
    </ContentLayout>
  );
};

export default AnnouncementsRoute;
