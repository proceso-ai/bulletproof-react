import { useQuery } from '@tanstack/react-query';

import { getKudosRecipients } from '@/lib/api-client';

export const useKudosRecipients = () => {
  return useQuery({
    queryKey: ['kudos-recipients'],
    queryFn: getKudosRecipients,
  });
};
