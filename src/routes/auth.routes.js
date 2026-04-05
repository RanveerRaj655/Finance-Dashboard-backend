import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../middleware/validate.js';
import { register, login } from '../controllers/auth.controller.js';

const router = Router();

// Registration Schema
const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(2),
  role: z.enum(['VIEWER', 'ANALYST', 'ADMIN']).optional().default('VIEWER')
});

// Login Schema
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string()
});

router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);

export default router;
