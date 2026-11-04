import { Router } from 'express';
import { requireAuth } from '../middlewares/auth.middleware';
import { requireRole } from '../middlewares/role.middleware';
import { asyncHandler } from '../utils/async-handler';
import { listActivityTemplates } from '../controllers/activity-templates.controller';

const router = Router();

router.use(requireAuth);
router.get('/', requireRole('PARENT'), asyncHandler(listActivityTemplates));

export default router;
