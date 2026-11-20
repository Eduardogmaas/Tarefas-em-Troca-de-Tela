import { Router } from 'express';
import { requireAuth } from '../middlewares/auth.middleware';
import { requireRole } from '../middlewares/role.middleware';
import { requireOwnership } from '../middlewares/ownership.middleware';
import { resolveChildOwner } from '../middlewares/resolvers/ownership.resolvers';
import { validate } from '../middlewares/validate.middleware';
import { createChildSchema } from '../schemas/user.schema';
import { asyncHandler } from '../utils/async-handler';
import * as childrenController from '../controllers/children.controller';

const router = Router();

router.use(requireAuth, requireRole('PARENT'));

router.post('/', validate({ body: createChildSchema }), asyncHandler(childrenController.createChild));
router.get('/', asyncHandler(childrenController.listChildren));
router.get('/:id/balance', requireOwnership(resolveChildOwner), asyncHandler(childrenController.getChildBalance));
router.get('/:id/completions', requireOwnership(resolveChildOwner), asyncHandler(childrenController.getChildHistory));
router.delete('/:id', requireOwnership(resolveChildOwner), asyncHandler(childrenController.deleteChild));

export default router;
