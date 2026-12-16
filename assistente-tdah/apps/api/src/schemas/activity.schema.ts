import { z } from 'zod';

const recurrence = z.enum(['ONCE', 'DAILY', 'WEEKLY']);
const title = z.string().trim().min(1, 'Informe o título').max(100);
const rewardMinutes = z.number().int().min(1).max(240);

export const createActivitySchema = z.object({
  childId: z.string().uuid(),
  title,
  description: z.string().trim().max(500).optional(),
  rewardMinutes,
  recurrence: recurrence.default('ONCE'),
  steps: z.array(z.string().trim().min(1).max(100)).max(10).optional(),
  icon: z.string().max(50).optional(),
});

// .strict() recusa qualquer campo fora da lista (ex.: parentId)
export const updateActivitySchema = z
  .object({
    title,
    description: z.string().max(500).nullable(),
    rewardMinutes,
    recurrence,
    active: z.boolean(),
    steps: z.array(z.string().trim().min(1).max(100)).max(10),
    icon: z.string().max(50).nullable(),
  })
  .partial()
  .strict();
