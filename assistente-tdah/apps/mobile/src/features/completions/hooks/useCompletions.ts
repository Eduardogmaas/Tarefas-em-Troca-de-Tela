import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../../../services/api';

export interface PendingCompletion {
  id: string;
  completedAt: string;
  child: { id: string; name: string };
  activity: {
    id: string;
    title: string;
    rewardMinutes: number;
  };
}

export function usePendingCompletions(childId?: string) {
  return useQuery({
    queryKey: ['pending-completions', childId],
    queryFn: () =>
      api
        .get<PendingCompletion[]>('/completions', { params: childId ? { childId } : {} })
        .then((res) => res.data),
  });
}

export function useCreateCompletion() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (activityId: string) => api.post('/completions', { activityId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activities'] });
    },
  });
}

export function useReviewCompletion() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: 'APPROVED' | 'REJECTED' }) =>
      api.patch(`/completions/${id}/review`, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pending-completions'] });
      queryClient.invalidateQueries({ queryKey: ['child-balance'] });
      queryClient.invalidateQueries({ queryKey: ['child-transactions'] });
      //queryClient.invalidateQueries({ queryKey: ['child-history'] });
    },
  });
}
