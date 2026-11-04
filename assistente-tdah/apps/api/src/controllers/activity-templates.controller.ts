import { Request, Response } from 'express';
import { activityTemplates } from '../data/activity-templates';

export function listActivityTemplates(req: Request, res: Response) {
  res.json(activityTemplates);
}
