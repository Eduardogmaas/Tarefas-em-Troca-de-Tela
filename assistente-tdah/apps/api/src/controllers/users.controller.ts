import { Request, Response } from 'express';
import { usersRepository } from '../repositories/users.repository';

export async function updatePushToken(req: Request, res: Response) {
  const { expoPushToken } = req.body;
  await usersRepository.updatePushToken(req.user.id, expoPushToken);
  res.status(204).send();
}
