import { Router } from 'express';
import { z } from 'zod';
import { list, getOne, updateRole, toggleStatus, remove } from '../controllers/user.controller.js';
import { authenticate, authorize, validate } from '../middleware/index.js';

const router = Router();

// Zod validation for updating roles
const roleSchema = z.object({
  role: z.enum(['VIEWER', 'ANALYST', 'ADMIN'])
});

// Since ALL user management routes require admin privileges,
// we can apply these middlewares globally to this exact router
router.use(authenticate, authorize('ADMIN'));

router.get('/', list);
router.get('/:id', getOne);
router.patch('/:id/role', validate(roleSchema), updateRole);
router.patch('/:id/status', toggleStatus);
router.delete('/:id', remove);

export default router;
