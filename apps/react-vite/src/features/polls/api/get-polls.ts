import { queryOptions, useQuery } from '@tanstack/react-query';

import { getPolls } from '@/lib/api-client';
import { QueryConfig } from '@/lib/react-query';

export const getPollsQueryOptions = ({ page = 1 }: { page?: number } = {}) => {
  return queryOptions({
    queryKey: ['polls', { page }],
    queryFn: () => getPolls(page),
  });
};

type UsePollsOptions = {
  page?: number;
  queryConfig?: QueryConfig<typeof getPollsQueryOptions>;
};

export const usePolls = ({ queryConfig, page }: UsePollsOptions) => {
  return useQuery({
    ...getPollsQueryOptions({ page }),
    ...queryConfig,
  });
};
