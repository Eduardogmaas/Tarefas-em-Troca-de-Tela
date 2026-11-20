import { z } from 'zod';

export const createCompletionSchema = z.object({ activityId: z.string().uuid() });

// a revisão só pode aprovar ou rejeitar
export const reviewCompletionSchema = z.object({ status: z.enum(['APPROVED', 'REJECTED']) });