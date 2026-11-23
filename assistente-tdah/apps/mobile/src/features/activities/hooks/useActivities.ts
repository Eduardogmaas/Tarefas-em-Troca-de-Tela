import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../../../services/api';

export interface Activity {
  id: string;
  title: string;
  description?: string;
  rewardMinutes: number;
  recurrence: 'ONCE' | 'DAILY' | 'WEEKLY';
  active: boolean;
  childId: string;
  status: 'AVAILABLE' | 'PENDING' | 'DONE';
  steps: { id: string; title: string; position: number }[];
  icon: string | null;
}

export function useActivities(childId?: string) {
  return useQuery({
    queryKey: ['activities', childId],
    queryFn: () =>
      api.get<Activity[]>('/activities', { params: childId ? { childId } : {} }).then((res) => res.data),
    enabled: !!childId || childId === undefined,
  });
}

interface CreateActivityInput {
  childId: string;
  title: string;
  description?: string;
  rewardMinutes: number;
  recurrence: 'ONCE' | 'DAILY' | 'WEEKLY';
  steps?: string[];
  icon?: string;
}

export function useCreateActivity() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateActivityInput) => api.post('/activities', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activities'] });
    },
  });
}
