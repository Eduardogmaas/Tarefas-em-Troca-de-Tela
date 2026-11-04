import { Request, Response, NextFunction } from 'express';

type OwnerResolver = (req: Request) => Promise<string | null>;

export function requireOwnership(resolveParentId: OwnerResolver) {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const ownerId = await resolveParentId(req);

      if (ownerId === null) {
        return res.status(404).json({ message: 'Recurso não encontrado' });
      }
      if (ownerId !== req.user.id) {
        return res.status(403).json({ message: 'Acesso não permitido a este recurso' });
      }
      next();
    } catch (err) {
      next(err);
    }
  };
}
