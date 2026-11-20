import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { Prisma } from '@prisma/client';

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if ((err as { type?: string })?.type === 'entity.parse.failed') {
    return res.status(400).json({ 
      message: 'JSON inválido no corpo da requisição' 
    });
  }

  if (err instanceof ZodError) {
    return res.status(400).json({
      message: 'Dados inválidos',
      issues: err.issues.map((i) => ({ path: i.path.join('.'), message: i.message })),
    });
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      return res.status(409).json({ message: 'Registro já existe' });
    }
    if (err.code === 'P2025') {
      return res.status(404).json({ message: 'Registro não encontrado' });
    }
  }

  console.error(err);
  res.status(500).json({ message: 'Erro interno do servidor' });
}
