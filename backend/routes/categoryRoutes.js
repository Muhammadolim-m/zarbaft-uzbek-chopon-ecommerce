import { Router } from 'express';
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../controllers/categoryController.js';
import { protect, requireAdmin } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = Router();

router.get('/', getCategories);
router.post('/', protect, requireAdmin, upload.single('image'), createCategory);
router.put('/:id', protect, requireAdmin, upload.single('image'), updateCategory);
router.delete('/:id', protect, requireAdmin, deleteCategory);

export default router;
