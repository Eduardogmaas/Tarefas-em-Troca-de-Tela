import { z } from 'zod';

export const createParentSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(1),
});

export const createChildSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(1),
  // parentId NÃO vem do body — é sempre req.user.id, nunca confiar em input do cliente aqui
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});
