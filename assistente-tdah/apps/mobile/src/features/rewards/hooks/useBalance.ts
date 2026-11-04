import { useQuery } from '@tanstack/react-query';
import { api } from '../../../services/api';

export function useMyBalance() {
  return useQuery({
    queryKey: ['my-balance'],
    queryFn: () =>
      api.get<{ totalMinutesEarned: number }>('/completions/me/balance').then((res) => res.data),
  });
}
