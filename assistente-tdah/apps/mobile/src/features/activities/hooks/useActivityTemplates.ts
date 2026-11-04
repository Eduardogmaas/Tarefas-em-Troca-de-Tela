import { useQuery } from '@tanstack/react-query';
import { api } from '../../../services/api';

export interface ActivityTemplate {
  id: string;
  title: string;
  suggestedRewardMinutes: number;
  suggestedRecurrence: 'ONCE' | 'DAILY' | 'WEEKLY';
  icon: string;
}

export function useActivityTemplates() {
  return useQuery({
    queryKey: ['activity-templates'],
    queryFn: () => api.get<ActivityTemplate[]>('/activity-templates').then((res) => res.data),
  });
}
