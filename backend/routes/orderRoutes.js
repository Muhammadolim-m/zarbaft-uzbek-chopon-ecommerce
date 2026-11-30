import { Router } from 'express';
import {
  createOrder,
  getMyOrders,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
} from '../controllers/orderController.js';
import { protect, optionalAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.post('/', optionalAuth, createOrder);
router.get('/my-orders', protect, getMyOrders);
router.get('/', protect, requireAdmin, getAllOrders);
router.get('/:id', protect, getOrderById);
router.put('/:id/status', protect, requireAdmin, updateOrderStatus);

export default router;
