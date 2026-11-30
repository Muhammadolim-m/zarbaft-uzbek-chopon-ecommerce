import { Router } from 'express';
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  replaceProductImage,
  deleteProductImage,
  deleteProduct,
} from '../controllers/productController.js';
import { protect, optionalAuth, requireAdmin } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = Router();

router.get('/', optionalAuth, getProducts);
router.get('/:id', getProductById);
router.post('/', protect, requireAdmin, upload.array('images', 10), createProduct);
router.put('/:id', protect, requireAdmin, upload.array('images', 10), updateProduct);
router.put('/:id/images/:imageId', protect, requireAdmin, upload.single('image'), replaceProductImage);
router.delete('/:id/images/:imageId', protect, requireAdmin, deleteProductImage);
router.delete('/:id', protect, requireAdmin, deleteProduct);

export default router;
