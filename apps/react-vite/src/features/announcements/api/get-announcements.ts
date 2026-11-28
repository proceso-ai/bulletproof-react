import { queryOptions, useQuery } from '@tanstack/react-query';

import { getAnnouncements } from '@/lib/api-client';
import { QueryConfig } from '@/lib/react-query';

export const getAnnouncementsQueryOptions = ({
  page = 1,
}: { page?: number } = {}) => {
  return queryOptions({
    queryKey: ['announcements', { page }],
    queryFn: () => getAnnouncements(page),
  });
};

type UseAnnouncementsOptions = {
  page?: number;
  queryConfig?: QueryConfig<typeof getAnnouncementsQueryOptions>;
};

export const useAnnouncements = ({
  queryConfig,
  page,
}: UseAnnouncementsOptions) => {
  return useQuery({
    ...getAnnouncementsQueryOptions({ page }),
    ...queryConfig,
  });
};
