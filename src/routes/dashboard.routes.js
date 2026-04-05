import { Router } from 'express';
import { 
  summary, 
  categories, 
  trends, 
  recentActivity 
} from '../controllers/dashboard.controller.js';
import { authenticate, authorize } from '../middleware/index.js';

const router = Router();

// Routes & RBAC Policies
router.get('/summary', authenticate, authorize('VIEWER', 'ANALYST', 'ADMIN'), summary);

router.get('/recent-activity', authenticate, authorize('VIEWER', 'ANALYST', 'ADMIN'), recentActivity);

router.get('/categories', authenticate, authorize('ANALYST', 'ADMIN'), categories);

router.get('/trends', authenticate, authorize('ANALYST', 'ADMIN'), trends);

export default router;
