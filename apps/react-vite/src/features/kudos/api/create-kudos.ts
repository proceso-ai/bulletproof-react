import { useMutation, useQueryClient } from '@tanstack/react-query';

import { createKudos } from '@/lib/api-client';
import { MutationConfig } from '@/lib/react-query';

import { getKudosListQueryOptions } from './get-kudos-list';

type UseCreateKudosOptions = {
  mutationConfig?: MutationConfig<typeof createKudos>;
};

export const useCreateKudos = ({
  mutationConfig,
}: UseCreateKudosOptions = {}) => {
  const queryClient = useQueryClient();

  const { onSuccess, ...restConfig } = mutationConfig || {};

  return useMutation({
    onSuccess: (...args) => {
      queryClient.invalidateQueries({
        queryKey: getKudosListQueryOptions().queryKey,
      });
      onSuccess?.(...args);
    },
    ...restConfig,
    mutationFn: createKudos,
  });
};
