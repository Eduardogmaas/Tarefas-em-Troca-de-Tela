export type Role = 'PARENT' | 'CHILD';
export type Recurrence = 'ONCE' | 'DAILY' | 'WEEKLY';
export type CompletionStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface User {
  id: string;
  name: string;
  role: Role;
}

export interface Activity {
  id: string;
  parentId: string;
  childId: string;
  title: string;
  description?: string;
  rewardMinutes: number;
  recurrence: Recurrence;
  active: boolean;
}

export interface ActivityCompletion {
  id: string;
  activityId: string;
  childId: string;
  status: CompletionStatus;
  completedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
  rewardMinutesGranted?: number;
}

export interface ActivityTemplate {
  id: string;
  title: string;
  suggestedRewardMinutes: number;
  suggestedRecurrence: Recurrence;
  icon: string;
}
