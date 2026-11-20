import { Router } from 'express';
import { requireAuth } from '../middlewares/auth.middleware';
import { requireRole } from '../middlewares/role.middleware';
import { requireOwnership } from '../middlewares/ownership.middleware';
import { resolveActivityOwner } from '../middlewares/resolvers/ownership.resolvers';
import { validate } from '../middlewares/validate.middleware';
import { createActivitySchema, updateActivitySchema } from '../schemas/activity.schema';
import { asyncHandler } from '../utils/async-handler';
import * as activitiesController from '../controllers/activities.controller';

const router = Router();

router.use(requireAuth);

router.post(
  '/',
  requireRole('PARENT'),
  validate({ body: createActivitySchema }),
  asyncHandler(activitiesController.createActivity)
);
router.get('/', requireRole('PARENT', 'CHILD'), asyncHandler(activitiesController.listActivities));
router.patch(
  '/:id',
  requireRole('PARENT'),
  requireOwnership(resolveActivityOwner),
  validate({ body: updateActivitySchema }),
  asyncHandler(activitiesController.updateActivity)
);
router.delete(
  '/:id',
  requireRole('PARENT'),
  requireOwnership(resolveActivityOwner),
  asyncHandler(activitiesController.deleteActivity)
);

export default router;

/*import { Router } from 'express';
import { requireAuth } from '../middlewares/auth.middleware';
import { requireRole } from '../middlewares/role.middleware';
import { requireOwnership } from '../middlewares/ownership.middleware';
import { resolveActivityOwner } from '../middlewares/resolvers/ownership.resolvers';
import { asyncHandler } from '../utils/async-handler';
import * as activitiesController from '../controllers/activities.controller';

const router = Router();

router.use(requireAuth);

router.post('/', requireRole('PARENT'), asyncHandler(activitiesController.createActivity));
router.get('/', requireRole('PARENT', 'CHILD'), asyncHandler(activitiesController.listActivities));
router.patch(
  '/:id',
  requireRole('PARENT'),
  requireOwnership(resolveActivityOwner),
  asyncHandler(activitiesController.updateActivity)
);
router.delete(
  '/:id',
  requireRole('PARENT'),
  requireOwnership(resolveActivityOwner),
  asyncHandler(activitiesController.deleteActivity)
);

export default router;*/
