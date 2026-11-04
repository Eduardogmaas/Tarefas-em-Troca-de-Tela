import { Request } from 'express';
import { activitiesRepository } from '../../repositories/activities.repository';
import { completionsRepository } from '../../repositories/completions.repository';
import { usersRepository } from '../../repositories/users.repository';

export async function resolveActivityOwner(req: Request) {
  const activity = await activitiesRepository.findById(req.params.id);
  return activity?.parentId ?? null;
}

export async function resolveCompletionOwner(req: Request) {
  const completion = await completionsRepository.findByIdWithActivity(req.params.id);
  return completion?.activity.parentId ?? null;
}

export async function resolveChildOwner(req: Request) {
  const child = await usersRepository.findById(req.params.id);
  return child?.parentId ?? null;
}
