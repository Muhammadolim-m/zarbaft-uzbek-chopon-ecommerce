import Wishlist from '../models/Wishlist.js';
import Product from '../models/Product.js';
import { AppError } from '../middleware/errorHandler.js';

export const getWishlist = async (req, res, next) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user._id }).populate({
      path: 'products',
      populate: { path: 'category', select: 'name slug' },
    });

    res.json({
      success: true,
      products: wishlist?.products?.filter(Boolean) || [],
    });
  } catch (error) {
    next(error);
  }
};

export const toggleWishlist = async (req, res, next) => {
  try {
    const { productId } = req.body;
    if (!productId) throw new AppError('Product ID is required', 400);

    const productExists = await Product.exists({ _id: productId });
    if (!productExists) throw new AppError('Product not found', 404);

    let wishlist = await Wishlist.findOne({ user: req.user._id });
    if (!wishlist) {
      wishlist = await Wishlist.create({ user: req.user._id, products: [productId] });
    } else {
      const idx = wishlist.products.findIndex((p) => String(p) === String(productId));
      if (idx > -1) {
        wishlist.products.splice(idx, 1);
      } else {
        wishlist.products.push(productId);
      }
      await wishlist.save();
    }

    await wishlist.populate({
      path: 'products',
      populate: { path: 'category', select: 'name slug' },
    });

    res.json({
      success: true,
      products: wishlist.products.filter(Boolean),
    });
  } catch (error) {
    next(error);
  }
};
