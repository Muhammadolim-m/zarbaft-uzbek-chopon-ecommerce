import mongoose from 'mongoose';
import Product from '../models/Product.js';
import Category from '../models/Category.js';
import { AppError } from '../middleware/errorHandler.js';
import { createSlug } from '../utils/slugify.js';
import { uploadBufferToCloudinary, deleteFromCloudinary } from '../utils/cloudinaryHelper.js';

const parseArrayField = (value, fallback = []) => {
  if (Array.isArray(value)) return value.map((v) => String(v).trim()).filter(Boolean);
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return fallback;
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) return parsed.map((v) => String(v).trim()).filter(Boolean);
    } catch {
      return trimmed.split(',').map((v) => v.trim()).filter(Boolean);
    }
  }
  return fallback;
};

export const getProducts = async (req, res, next) => {
  try {
    const {
      search,
      category,
      minPrice,
      maxPrice,
      size,
      color,
      featured,
      sort = 'newest',
      page = 1,
      limit = 12,
      includeInactive,
    } = req.query;

    const matchStage = {};

    const isAdminRequest = includeInactive === 'true' && req.user?.role === 'admin';
    if (!isAdminRequest) {
      matchStage.isActive = true;
    }

    if (featured === 'true') {
      matchStage.isFeatured = true;
    }

    if (category && category !== 'all') {
      if (mongoose.Types.ObjectId.isValid(category)) {
        matchStage.category = new mongoose.Types.ObjectId(category);
      } else {
        const catDoc = await Category.findOne({ slug: category.toLowerCase() });
        if (catDoc) {
          matchStage.category = catDoc._id;
        } else {
          return res.json({ success: true, products: [], total: 0, page: 1, totalPages: 0 });
        }
      }
    }

    if (size) {
      matchStage.sizes = { $in: [size] };
    }

    if (color) {
      matchStage.colors = { $in: [new RegExp(`^${color}$`, 'i')] };
    }

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      matchStage.$or = [{ name: regex }, { description: regex }, { material: regex }];
    }

    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.min(100, Math.max(1, Number(limit) || 12));
    const skip = (pageNum - 1) * limitNum;

    const pipeline = [
      { $match: matchStage },
      {
        $addFields: {
          effectivePrice: {
            $cond: [
              {
                $and: [
                  { $gt: ['$discountPrice', 0] },
                  { $lt: ['$discountPrice', '$price'] },
                ],
              },
              '$discountPrice',
              '$price',
            ],
          },
        },
      },
    ];

    const priceFilter = {};
    if (minPrice !== undefined && minPrice !== '') priceFilter.$gte = Number(minPrice);
    if (maxPrice !== undefined && maxPrice !== '') priceFilter.$lte = Number(maxPrice);
    if (Object.keys(priceFilter).length > 0) {
      pipeline.push({ $match: { effectivePrice: priceFilter } });
    }

    let sortStage = { createdAt: -1 };
    if (sort === 'price_asc') sortStage = { effectivePrice: 1, createdAt: -1 };
    else if (sort === 'price_desc') sortStage = { effectivePrice: -1, createdAt: -1 };
    else if (sort === 'bestselling') sortStage = { soldCount: -1, createdAt: -1 };

    pipeline.push({ $sort: sortStage });

    pipeline.push({
      $facet: {
        metadata: [{ $count: 'total' }],
        data: [
          { $skip: skip },
          { $limit: limitNum },
          {
            $lookup: {
              from: 'categories',
              localField: 'category',
              foreignField: '_id',
              as: 'category',
            },
          },
          { $unwind: { path: '$category', preserveNullAndEmptyArrays: true } },
        ],
      },
    });

    const [result] = await Product.aggregate(pipeline);
    const total = result.metadata[0]?.total || 0;
    const totalPages = Math.ceil(total / limitNum);

    res.json({
      success: true,
      products: result.data,
      total,
      page: pageNum,
      totalPages,
    });
  } catch (error) {
    next(error);
  }
};

export const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const query = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { slug: id };
    const product = await Product.findOne(query).populate('category', 'name slug');

    if (!product) {
      throw new AppError('Product not found', 404);
    }

    const relatedProducts = await Product.find({
      category: product.category?._id,
      _id: { $ne: product._id },
      isActive: true,
    })
      .populate('category', 'name slug')
      .limit(4)
      .sort({ soldCount: -1, createdAt: -1 });

    res.json({ success: true, product, relatedProducts });
  } catch (error) {
    next(error);
  }
};

export const createProduct = async (req, res, next) => {
  try {
    const {
      name,
      description,
      price,
      discountPrice,
      category,
      sizes,
      colors,
      stock,
      material,
      isFeatured,
      isActive,
    } = req.body;

    if (!name || !description || price === undefined || !category) {
      throw new AppError('Name, description, price, and category are required', 400);
    }

    const numPrice = Number(price);
    const numDiscount =
      discountPrice !== undefined && discountPrice !== '' && discountPrice !== null
        ? Number(discountPrice)
        : null;

    if (Number.isNaN(numPrice) || numPrice < 0) {
      throw new AppError('Valid regular price is required', 400);
    }
    if (numDiscount !== null && (Number.isNaN(numDiscount) || numDiscount < 0 || numDiscount >= numPrice)) {
      throw new AppError('Discount price must be non-negative and lower than regular price', 400);
    }

    const categoryDoc = await Category.findById(category);
    if (!categoryDoc) throw new AppError('Selected category does not exist', 400);

    const uploadedImages = [];
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const uploaded = await uploadBufferToCloudinary(file.buffer, 'zarbaft/products');
        uploadedImages.push(uploaded);
      }
    }

    const baseSlug = createSlug(name) || 'chopon';
    const uniqueSlug = `${baseSlug}-${Date.now().toString(36).slice(-5)}`;

    const product = await Product.create({
      name: name.trim(),
      slug: uniqueSlug,
      description: description.trim(),
      price: numPrice,
      discountPrice: numDiscount,
      category: categoryDoc._id,
      sizes: parseArrayField(sizes, ['M', 'L', 'XL']),
      colors: parseArrayField(colors, ['Emerald']),
      stock: Math.max(0, Number(stock) || 0),
      material: material?.trim() || 'Handwoven Silk & Cotton',
      images: uploadedImages,
      isFeatured: isFeatured === 'true' || isFeatured === true,
      isActive: isActive !== undefined ? isActive === 'true' || isActive === true : true,
    });

    await product.populate('category', 'name slug');
    res.status(201).json({ success: true, product });
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) throw new AppError('Product not found', 404);

    const {
      name,
      description,
      price,
      discountPrice,
      category,
      sizes,
      colors,
      stock,
      material,
      isFeatured,
      isActive,
    } = req.body;

    if (name !== undefined && name.trim()) product.name = name.trim();
    if (description !== undefined && description.trim()) product.description = description.trim();

    const nextPrice = price !== undefined ? Number(price) : product.price;
    if (Number.isNaN(nextPrice) || nextPrice < 0) {
      throw new AppError('Invalid regular price', 400);
    }

    let nextDiscount = product.discountPrice;
    if (discountPrice !== undefined) {
      nextDiscount =
        discountPrice === '' || discountPrice === null || Number(discountPrice) === 0
          ? null
          : Number(discountPrice);
    }
    if (nextDiscount !== null && (Number.isNaN(nextDiscount) || nextDiscount < 0 || nextDiscount >= nextPrice)) {
      throw new AppError('Discount price must be lower than regular price', 400);
    }

    product.price = nextPrice;
    product.discountPrice = nextDiscount;

    if (category !== undefined) {
      const catDoc = await Category.findById(category);
      if (!catDoc) throw new AppError('Category not found', 400);
      product.category = catDoc._id;
    }

    if (sizes !== undefined) product.sizes = parseArrayField(sizes, product.sizes);
    if (colors !== undefined) product.colors = parseArrayField(colors, product.colors);
    if (stock !== undefined) product.stock = Math.max(0, Number(stock) || 0);
    if (material !== undefined) product.material = material.trim();
    if (isFeatured !== undefined) product.isFeatured = isFeatured === 'true' || isFeatured === true;
    if (isActive !== undefined) product.isActive = isActive === 'true' || isActive === true;

    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const uploaded = await uploadBufferToCloudinary(file.buffer, 'zarbaft/products');
        product.images.push(uploaded);
      }
    }

    await product.save();
    await product.populate('category', 'name slug');
    res.json({ success: true, product });
  } catch (error) {
    next(error);
  }
};

export const replaceProductImage = async (req, res, next) => {
  try {
    const { id, imageId } = req.params;
    if (!req.file) throw new AppError('New image file is required', 400);

    const product = await Product.findById(id);
    if (!product) throw new AppError('Product not found', 404);

    const imgIndex = product.images.findIndex((img) => String(img._id) === imageId);
    if (imgIndex === -1) throw new AppError('Image not found on this product', 404);

    const oldPublicId = product.images[imgIndex].publicId;
    const uploaded = await uploadBufferToCloudinary(req.file.buffer, 'zarbaft/products');

    product.images[imgIndex] = uploaded;
    await product.save();

    if (oldPublicId) {
      await deleteFromCloudinary(oldPublicId);
    }

    await product.populate('category', 'name slug');
    res.json({ success: true, product });
  } catch (error) {
    next(error);
  }
};

export const deleteProductImage = async (req, res, next) => {
  try {
    const { id, imageId } = req.params;
    const product = await Product.findById(id);
    if (!product) throw new AppError('Product not found', 404);

    const img = product.images.find((item) => String(item._id) === imageId);
    if (!img) throw new AppError('Image not found on this product', 404);

    if (img.publicId) {
      await deleteFromCloudinary(img.publicId);
    }

    product.images = product.images.filter((item) => String(item._id) !== imageId);
    await product.save();
    await product.populate('category', 'name slug');

    res.json({ success: true, product });
  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) throw new AppError('Product not found', 404);

    for (const img of product.images) {
      if (img.publicId) {
        await deleteFromCloudinary(img.publicId);
      }
    }

    await product.deleteOne();
    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    next(error);
  }
};
