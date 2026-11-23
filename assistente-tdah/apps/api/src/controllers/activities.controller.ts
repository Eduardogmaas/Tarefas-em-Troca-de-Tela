import { Request, Response } from 'express';
import { activitiesRepository } from '../repositories/activities.repository';
import { usersRepository } from '../repositories/users.repository';
import { computeActivityStatus, startOfWeek } from '../domain/activity-status';

export async function createActivity(req: Request, res: Response) {
  const { childId, title, description, rewardMinutes, recurrence, steps, icon } = req.body;

  const child = await usersRepository.findChildById(childId, req.user.id);
  if (!child) return res.status(404).json({ message: 'Filho não encontrado' });

  const activity = await activitiesRepository.create({
    parentId: req.user.id,
    childId,
    title,
    description,
    rewardMinutes,
    recurrence,
    steps,
    icon,
  });

  res.status(201).json(activity);
}

export async function listActivities(req: Request, res: Response) {
  let childId: string;

  if (req.user.role === 'CHILD') {
    childId = req.user.id;
  } else {
    const queryChildId = req.query.childId as string | undefined;
    if (!queryChildId) {
      return res.status(400).json({ message: 'childId é obrigatório' });
    }

    const child = await usersRepository.findChildById(queryChildId, req.user.id);
    if (!child) {
      return res.status(404).json({ message: 'Filho não encontrado' });
    }

    childId = queryChildId;
  }

    const now = new Date();
    const activities = await activitiesRepository.findByChildIdWithStatusData(childId, startOfWeek(now));
    res.json(
      activities.map(({ completions, ...activity }) => ({
        ...activity,
        status: computeActivityStatus(activity.recurrence, completions, now),
      }))
  );
}

/*export async function listActivities(req: Request, res: Response) {
  const childId = req.user.role === 'CHILD' ? req.user.id : (req.query.childId as string);

  if (!childId) {
    return res.status(400).json({ message: 'childId é obrigatório' });
  }

  const activities = await activitiesRepository.findByChildId(childId);
  res.json(activities);
}alterado C3*/

export async function updateActivity(req: Request, res: Response) {
  // propriedade já garantida pelo middleware requireOwnership(resolveActivityOwner)
  const updated = await activitiesRepository.update(req.params.id, req.body);
  res.json(updated);
}

export async function deleteActivity(req: Request, res: Response) {
  // propriedade já garantida pelo middleware requireOwnership(resolveActivityOwner)
  await activitiesRepository.deactivate(req.params.id);
  res.status(204).send();
}
