import { queryOptions, useQuery } from '@tanstack/react-query';

import { getPoll } from '@/lib/api-client';
import { QueryConfig } from '@/lib/react-query';

export const getPollQueryOptions = (pollId: string) => {
  return queryOptions({
    queryKey: ['polls', pollId],
    queryFn: () => getPoll(pollId),
  });
};

type UsePollOptions = {
  pollId: string;
  queryConfig?: QueryConfig<typeof getPollQueryOptions>;
};

export const usePoll = ({ pollId, queryConfig }: UsePollOptions) => {
  return useQuery({
    ...getPollQueryOptions(pollId),
    ...queryConfig,
  });
};
