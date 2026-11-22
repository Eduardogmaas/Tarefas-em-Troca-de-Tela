import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../../../services/api';
import type { ScreenTimeBalance } from '../../rewards/hooks/useBalance';

export interface Child {
  id: string;
  name: string;
  email: string;
}

export function useChildren() {
  return useQuery({
    queryKey: ['children'],
    queryFn: () => api.get<Child[]>('/children').then((res) => res.data),
  });
}

interface CreateChildInput {
  name: string;
  email: string;
  password: string;
}

export function useCreateChild() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateChildInput) => api.post('/children', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['children'] });
    },
  });
}

export function useChildBalance(childId: string) {
  return useQuery({
    queryKey: ['child-balance', childId],
    queryFn: () =>
      api.get<ScreenTimeBalance>(`/children/${childId}/balance`).then((res) => res.data),
    enabled: !!childId,
  });
}

/*export function useChildBalance(childId: string) {
  return useQuery({
    queryKey: ['child-balance', childId],
    queryFn: () =>
      api.get<{ totalMinutesEarned: number }>(`/children/${childId}/balance`).then((res) => res.data),
    enabled: !!childId,
  });
}*/

export interface ScreenTimeTransaction {
  id: string;
  type: 'EARNED' | 'SPENT';
  minutes: number; // positivo = ganho, negativo = uso
  createdAt: string;
  description: string;
}

export function useChildTransactions(childId: string) {
  return useQuery({
    queryKey: ['child-transactions', childId],
    queryFn: () =>
      api.get<ScreenTimeTransaction[]>(`/children/${childId}/transactions`).then((res) => res.data),
    enabled: !!childId,
  });
}

export function useSpendScreenTime(childId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: { minutes: number; note?: string }) =>
      api.post<ScreenTimeBalance>(`/children/${childId}/screen-time/spend`, data).then((res) => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['child-balance'] });
      queryClient.invalidateQueries({ queryKey: ['child-transactions'] });
    },
  });
}

/*export interface ChildHistoryItem {
  id: string;
  activityTitle: string;
  rewardMinutesGranted: number;
  reviewedAt: string;
}

export function useChildHistory(childId: string) {
  return useQuery({
    queryKey: ['child-history', childId],
    queryFn: () =>
      api.get<ChildHistoryItem[]>(`/children/${childId}/completions`).then((res) => res.data),
    enabled: !!childId,
  });
}*/
