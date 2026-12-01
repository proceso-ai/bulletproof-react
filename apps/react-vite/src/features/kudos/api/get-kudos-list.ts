import { queryOptions, useQuery } from '@tanstack/react-query';

import { getKudosList } from '@/lib/api-client';

export const getKudosListQueryOptions = ({ page }: { page?: number } = {}) => {
  return queryOptions({
    queryKey: page ? ['kudos', { page }] : ['kudos'],
    queryFn: () => getKudosList(page),
  });
};

export const useKudosList = ({ page }: { page?: number }) => {
  return useQuery(getKudosListQueryOptions({ page }));
};
