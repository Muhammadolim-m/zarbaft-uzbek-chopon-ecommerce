import { Router } from 'express';
import {
  getPublicSettings,
  getAdminSettings,
  updateAdminSettings,
} from '../controllers/settingsController.js';
import { protect, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/public', getPublicSettings);
router.get('/admin', protect, requireAdmin, getAdminSettings);
router.put('/admin', protect, requireAdmin, updateAdminSettings);

export default router;
