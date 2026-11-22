import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import { usersRepository } from '../repositories/users.repository';
import { completionsRepository } from '../repositories/completions.repository';
import { screenTimeRepository } from '../repositories/screen-time.repository';

export async function createChild(req: Request, res: Response) {
  const { name, email, password } = req.body;

  const existing = await usersRepository.findByEmail(email);
  if (existing) return res.status(409).json({ message: 'E-mail já cadastrado' });

  const passwordHash = await bcrypt.hash(password, 10);
  const child = await usersRepository.createChild({
    email,
    passwordHash,
    name,
    parentId: req.user.id,
  });

  res.status(201).json({ id: child.id, name: child.name });
}

export async function listChildren(req: Request, res: Response) {
  const children = await usersRepository.findChildrenByParentId(req.user.id);
  res.json(children.map((c) => ({ id: c.id, name: c.name, email: c.email })));
}

export async function getChildBalance(req: Request, res: Response) {
  // propriedade já garantida pelo middleware requireOwnership(resolveChildOwner)
  res.json(await screenTimeRepository.getBalance(req.params.id));
}

/*export async function getChildBalance(req: Request, res: Response) {
  // propriedade já garantida pelo middleware requireOwnership(resolveChildOwner)
  const result = await completionsRepository.sumApprovedMinutesByChildId(req.params.id);
  res.json({ totalMinutesEarned: result._sum.rewardMinutesGranted ?? 0 });
}*/

export async function getChildHistory(req: Request, res: Response) {
  // propriedade já garantida pelo middleware requireOwnership(resolveChildOwner)
  const history = await completionsRepository.findApprovedHistoryByChildId(req.params.id);

  res.json(
    history.map((h) => ({
      id: h.id,
      activityTitle: h.activity.title,
      rewardMinutesGranted: h.rewardMinutesGranted,
      reviewedAt: h.reviewedAt,
    }))
  );
}

export async function getChildTransactions(req: Request, res: Response) {
  // propriedade já garantida pelo middleware requireOwnership(resolveChildOwner)
  const transactions = await screenTimeRepository.listByChildId(req.params.id);

  res.json(
    transactions.map((t) => ({
      id: t.id,
      type: t.type,
      minutes: t.minutes,
      createdAt: t.createdAt,
      description:
        t.type === 'EARNED' ? (t.completion?.activity.title ?? 'Atividade aprovada') : (t.note ?? 'Uso de tela'),
    }))
  );
}

export async function spendScreenTime(req: Request, res: Response) {
  // propriedade já garantida pelo middleware requireOwnership(resolveChildOwner)
  const { minutes, note } = req.body as { minutes: number; note?: string };

  const { balanceMinutes } = await screenTimeRepository.getBalance(req.params.id);
  if (minutes > balanceMinutes) {
    return res.status(422).json({ message: 'Saldo insuficiente' });
  }

  await screenTimeRepository.spend(req.params.id, minutes, req.user.id, note);
  res.status(201).json(await screenTimeRepository.getBalance(req.params.id));
}

export async function deleteChild(req: Request, res: Response) {
  // propriedade já garantida pelo middleware requireOwnership(resolveChildOwner)
  await usersRepository.deleteChild(req.params.id, req.user.id);
  res.status(204).send();
}
