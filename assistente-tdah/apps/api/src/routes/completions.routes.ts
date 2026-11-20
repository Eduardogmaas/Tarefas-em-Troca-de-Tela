import { Router } from 'express';
import { requireAuth } from '../middlewares/auth.middleware';
import { requireRole } from '../middlewares/role.middleware';
import { requireOwnership } from '../middlewares/ownership.middleware';
import { resolveCompletionOwner } from '../middlewares/resolvers/ownership.resolvers';
import { validate } from '../middlewares/validate.middleware';
import { createCompletionSchema, reviewCompletionSchema } from '../schemas/completion.schema';
import { asyncHandler } from '../utils/async-handler';
import * as completionsController from '../controllers/completions.controller';

const router = Router();

router.use(requireAuth);

router.post(
  '/',
  requireRole('CHILD'),
  validate({ body: createCompletionSchema }),
  asyncHandler(completionsController.createCompletion)
);
router.get('/', requireRole('PARENT'), asyncHandler(completionsController.listPendingCompletions));
router.get('/me/balance', requireRole('CHILD'), asyncHandler(completionsController.getMyBalance));
router.patch(
  '/:id/review',
  requireRole('PARENT'),
  requireOwnership(resolveCompletionOwner),
  validate({ body: reviewCompletionSchema }),
  asyncHandler(completionsController.reviewCompletion)
);

export default router;

/*import { Router } from 'express';
import { requireAuth } from '../middlewares/auth.middleware';
import { requireRole } from '../middlewares/role.middleware';
import { requireOwnership } from '../middlewares/ownership.middleware';
import { resolveCompletionOwner } from '../middlewares/resolvers/ownership.resolvers';
import { asyncHandler } from '../utils/async-handler';
import * as completionsController from '../controllers/completions.controller';

const router = Router();

router.use(requireAuth);

router.post('/', requireRole('CHILD'), asyncHandler(completionsController.createCompletion));
router.get('/', requireRole('PARENT'), asyncHandler(completionsController.listPendingCompletions));
router.get('/me/balance', requireRole('CHILD'), asyncHandler(completionsController.getMyBalance));
router.patch(
  '/:id/review',
  requireRole('PARENT'),
  requireOwnership(resolveCompletionOwner),
  asyncHandler(completionsController.reviewCompletion)
);

export default router;*/
