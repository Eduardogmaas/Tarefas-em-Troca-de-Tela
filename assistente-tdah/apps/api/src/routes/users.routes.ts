import { Router } from 'express';
import { requireAuth } from '../middlewares/auth.middleware';
import { asyncHandler } from '../utils/async-handler';
import * as usersController from '../controllers/users.controller';

const router = Router();

router.use(requireAuth);

router.patch('/me/push-token', asyncHandler(usersController.updatePushToken));

export default router;
