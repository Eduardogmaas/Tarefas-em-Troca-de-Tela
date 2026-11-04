import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../../../services/api';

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
      api.get<{ totalMinutesEarned: number }>(`/children/${childId}/balance`).then((res) => res.data),
    enabled: !!childId,
  });
}

export interface ChildHistoryItem {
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
}
