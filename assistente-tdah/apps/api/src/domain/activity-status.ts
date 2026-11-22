import { CompletionStatus, Recurrence } from '@prisma/client';

export type ActivityStatus = 'AVAILABLE' | 'PENDING' | 'DONE';

export function startOfDay(now: Date): Date {
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  return d;
}

// semana começando na segunda-feira
export function startOfWeek(now: Date): Date {
  const d = startOfDay(now);
  const daysSinceMonday = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - daysSinceMonday);
  return d;
}

// início do período; ONCE devolve null (qualquer aprovação vale para sempre)
function periodStart(recurrence: Recurrence, now: Date): Date | null {
  if (recurrence === 'DAILY') return startOfDay(now);
  if (recurrence === 'WEEKLY') return startOfWeek(now);
  return null;
}

export function computeActivityStatus(
  recurrence: Recurrence,
  completions: { status: CompletionStatus; completedAt: Date }[],
  now: Date = new Date()
): ActivityStatus {
  if (completions.some((c) => c.status === 'PENDING')) return 'PENDING';
  const start = periodStart(recurrence, now);
  const done = completions.some((c) => c.status === 'APPROVED' && (start === null || c.completedAt >= start));
  return done ? 'DONE' : 'AVAILABLE';
}