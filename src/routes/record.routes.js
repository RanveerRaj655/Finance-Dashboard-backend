import { Router } from 'express';
import { z } from 'zod';
import { create, getAll, getOne, update, remove } from '../controllers/record.controller.js';
import { authenticate, authorize, validate } from '../middleware/index.js';

const router = Router();

// Zod validation schemas
const createRecordSchema = z.object({
  amount: z.number().positive('Amount must be positive'),
  type: z.enum(['INCOME', 'EXPENSE']),
  category: z.string().min(1, 'Category cannot be empty'),
  date: z.coerce.date(), // Coerces ISO string to Date object
  notes: z.string().optional()
});

// For partial updates, all fields are optional
const updateRecordSchema = createRecordSchema.partial();

// Routes & RBAC Policies
router.get('/', authenticate, authorize('VIEWER', 'ANALYST', 'ADMIN'), getAll);

router.get('/:id', authenticate, authorize('VIEWER', 'ANALYST', 'ADMIN'), getOne);

router.post('/', authenticate, authorize('ADMIN'), validate(createRecordSchema), create);

router.put('/:id', authenticate, authorize('ADMIN'), validate(updateRecordSchema), update);

router.delete('/:id', authenticate, authorize('ADMIN'), remove);

export default router;
