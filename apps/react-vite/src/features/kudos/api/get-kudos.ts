import { queryOptions, useQuery } from '@tanstack/react-query';

import { getKudos } from '@/lib/api-client';

export const getKudosQueryOptions = (kudosId: string) => {
  return queryOptions({
    queryKey: ['kudos', kudosId],
    queryFn: () => getKudos(kudosId),
  });
};

export const useKudos = ({ kudosId }: { kudosId: string }) => {
  return useQuery(getKudosQueryOptions(kudosId));
};
