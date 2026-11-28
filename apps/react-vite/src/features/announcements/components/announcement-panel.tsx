import { Spinner } from '@/components/ui/spinner';

import { useAnnouncement } from '../api/get-announcement';

import { AnnouncementView } from './announcement-view';
import { LoadError } from './load-error';

// the body shown when an announcement opens over the list
export const AnnouncementPanel = ({
  announcementId,
}: {
  announcementId: string;
}) => {
  const announcementQuery = useAnnouncement({ announcementId });

  if (announcementQuery.isLoading) {
    return (
      <div className="flex h-48 w-full items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  const announcement = announcementQuery.data?.data;

  if (!announcement) {
    return (
      <LoadError
        message="Failed to load this announcement."
        onRetry={() => announcementQuery.refetch()}
      />
    );
  }

  return <AnnouncementView announcement={announcement} />;
};
