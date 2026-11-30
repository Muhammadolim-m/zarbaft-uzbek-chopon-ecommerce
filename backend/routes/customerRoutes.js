import { Router } from 'express';
import { getCustomers, getCustomerDetails } from '../controllers/customerController.js';
import { protect, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/', protect, requireAdmin, getCustomers);
router.get('/:id', protect, requireAdmin, getCustomerDetails);

export default router;
