import Category from '../models/Category.js';
import Product from '../models/Product.js';
import { AppError } from '../middleware/errorHandler.js';
import { createSlug } from '../utils/slugify.js';
import { uploadBufferToCloudinary, deleteFromCloudinary } from '../utils/cloudinaryHelper.js';

export const getCategories = async (req, res, next) => {
  try {
    const includeInactive = req.query.all === 'true';
    const filter = includeInactive ? {} : { isActive: true };
    const categories = await Category.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, categories });
  } catch (error) {
    next(error);
  }
};

export const createCategory = async (req, res, next) => {
  try {
    const { name, description, isActive } = req.body;
    if (!name || !name.trim()) {
      throw new AppError('Category name is required', 400);
    }

    const slug = `${createSlug(name)}-${Date.now().toString(36).slice(-4)}`;
    let image = { url: '', publicId: '' };

    if (req.file) {
      image = await uploadBufferToCloudinary(req.file.buffer, 'zarbaft/categories');
    } else if (req.body.imageUrl) {
      image = { url: req.body.imageUrl, publicId: '' };
    }

    const category = await Category.create({
      name: name.trim(),
      slug: createSlug(name) || slug,
      description: description || '',
      image,
      isActive: isActive !== undefined ? isActive === 'true' || isActive === true : true,
    });

    res.status(201).json({ success: true, category });
  } catch (error) {
    next(error);
  }
};

export const updateCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) throw new AppError('Category not found', 404);

    const { name, description, isActive } = req.body;
    if (name !== undefined && name.trim()) {
      category.name = name.trim();
      category.slug = createSlug(name) || category.slug;
    }
    if (description !== undefined) category.description = description;
    if (isActive !== undefined) {
      category.isActive = isActive === 'true' || isActive === true;
    }

    if (req.file) {
      if (category.image?.publicId) {
        await deleteFromCloudinary(category.image.publicId);
      }
      category.image = await uploadBufferToCloudinary(req.file.buffer, 'zarbaft/categories');
    }

    await category.save();
    res.json({ success: true, category });
  } catch (error) {
    next(error);
  }
};

export const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) throw new AppError('Category not found', 404);

    const linkedProducts = await Product.countDocuments({ category: category._id });
    if (linkedProducts > 0) {
      throw new AppError(
        `Cannot delete category with ${linkedProducts} assigned product(s). Reassign or delete them first.`,
        400
      );
    }

    if (category.image?.publicId) {
      await deleteFromCloudinary(category.image.publicId);
    }

    await category.deleteOne();
    res.json({ success: true, message: 'Category deleted successfully' });
  } catch (error) {
    next(error);
  }
};
