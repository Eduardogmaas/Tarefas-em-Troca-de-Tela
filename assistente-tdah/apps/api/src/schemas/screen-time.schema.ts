import { z } from 'zod';

export const spendScreenTimeSchema = z.object({
  minutes: z.number().int().min(1).max(1440),
  note: z.string().trim().max(200).optional(),
});