import { queryOptions, useQuery } from '@tanstack/react-query';

import { getAnnouncement } from '@/lib/api-client';
import { QueryConfig } from '@/lib/react-query';

export const getAnnouncementQueryOptions = (announcementId: string) => {
  return queryOptions({
    queryKey: ['announcements', announcementId],
    queryFn: () => getAnnouncement(announcementId),
  });
};

type UseAnnouncementOptions = {
  announcementId: string;
  queryConfig?: QueryConfig<typeof getAnnouncementQueryOptions>;
};

export const useAnnouncement = ({
  announcementId,
  queryConfig,
}: UseAnnouncementOptions) => {
  return useQuery({
    ...getAnnouncementQueryOptions(announcementId),
    ...queryConfig,
  });
};
