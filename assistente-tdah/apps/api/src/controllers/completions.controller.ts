import { Request, Response } from 'express';
import { completionsRepository } from '../repositories/completions.repository';
import { screenTimeRepository } from '../repositories/screen-time.repository';
import { sendPushNotification } from '../services/notification.service';
import { CompletionStatus } from '@prisma/client';

export async function createCompletion(req: Request, res: Response) {
  const { activityId } = req.body;
  const completion = await completionsRepository.create(activityId, req.user.id);
  res.status(201).json(completion);
}

export async function listPendingCompletions(req: Request, res: Response) {
  const childId = req.query.childId as string | undefined;
  const completions = await completionsRepository.findPendingByParentId(req.user.id, childId);
  res.json(completions);
}

/*export async function getMyBalance(req: Request, res: Response) {
  const result = await completionsRepository.sumApprovedMinutesByChildId(req.user.id);
  res.json({ totalMinutesEarned: result._sum.rewardMinutesGranted ?? 0 });
}*/

export async function getMyBalance(req: Request, res: Response) {
  res.json(await screenTimeRepository.getBalance(req.user.id));
}

export async function reviewCompletion(req: Request, res: Response) {
  const { status } = req.body as { status: CompletionStatus };

  // propriedade já garantida pelo middleware requireOwnership(resolveCompletionOwner)
  const completion = await completionsRepository.findByIdWithActivity(req.params.id);
  if (!completion) return res.status(404).json({ message: 'Solicitação não encontrada' });

  if (completion.status !== 'PENDING') {
    return res.status(409).json({ message: 'Esta solicitação já foi revisada' });
  }

  let updated;
  if (status === 'APPROVED') {
    updated = await completionsRepository.approve(
      req.params.id,
      req.user.id,
      completion.childId,
      completion.activity.rewardMinutes
    );
    if (!updated) return res.status(409).json({ message: 'Esta solicitação já foi revisada' });
  } else {
    updated = await completionsRepository.review(req.params.id, status, req.user.id);
  }

  if (completion.child.expoPushToken) {
    await sendPushNotification({
      to: completion.child.expoPushToken,
      title: status === 'APPROVED' ? 'Atividade aprovada!' : 'Atividade não aprovada',
      body:
        status === 'APPROVED'
          ? `Você ganhou ${completion.activity.rewardMinutes} minutos de tela por "${completion.activity.title}"`
          : `Sua atividade "${completion.activity.title}" precisa ser refeita`,
      data: { completionId: completion.id },
    });
  }

  res.json(updated);
}

/*export async function reviewCompletion(req: Request, res: Response) {
  const { status } = req.body as { status: CompletionStatus };

  // propriedade já garantida pelo middleware requireOwnership(resolveCompletionOwner)
  const completion = await completionsRepository.findByIdWithActivity(req.params.id);
  if (!completion) return res.status(404).json({ message: 'Solicitação não encontrada' });

  if (completion.status !== 'PENDING') {
    return res.status(409).json({ message: 'Esta solicitação já foi revisada' });
  }

  const rewardMinutesGranted = status === 'APPROVED' ? completion.activity.rewardMinutes : undefined;

  const updated = await completionsRepository.review(
    req.params.id,
    status,
    req.user.id,
    rewardMinutesGranted
  );

  if (completion.child.expoPushToken) {
    await sendPushNotification({
      to: completion.child.expoPushToken,
      title: status === 'APPROVED' ? 'Atividade aprovada!' : 'Atividade não aprovada',
      body:
        status === 'APPROVED'
          ? `Você ganhou ${completion.activity.rewardMinutes} minutos de tela por "${completion.activity.title}"`
          : `Sua atividade "${completion.activity.title}" precisa ser refeita`,
      data: { completionId: completion.id },
    });
  }

  res.json(updated);
}*/
