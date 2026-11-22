import { useQuery } from '@tanstack/react-query';
import { api } from '../../../services/api';

export interface ScreenTimeBalance {
  balanceMinutes: number;
  totalEarned: number;
  totalSpent: number;
}

export function useMyBalance() {
  return useQuery({
    queryKey: ['my-balance'],
    queryFn: () => api.get<ScreenTimeBalance>('/completions/me/balance').then((res) => res.data),
  });
}
/* substituição C6
import { useQuery } from '@tanstack/react-query';
import { api } from '../../../services/api';

export function useMyBalance() {
  return useQuery({
    queryKey: ['my-balance'],
    queryFn: () =>
      api.get<{ totalMinutesEarned: number }>('/completions/me/balance').then((res) => res.data),
  });
}*/ 
