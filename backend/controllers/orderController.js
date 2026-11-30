import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { AppError } from '../middleware/errorHandler.js';
import { generateOrderId } from '../utils/generateOrderId.js';
import { sendOrderTelegramNotification } from '../utils/telegram.js';

export const createOrder = async (req, res, next) => {
  const decrementedItems = [];

  try {
    const { customerInfo, items } = req.body;

    if (!customerInfo?.fullName || !customerInfo?.phone || !customerInfo?.address) {
      throw new AppError('Full name, phone number, and delivery address are required', 400);
    }

    if (!Array.isArray(items) || items.length === 0) {
      throw new AppError('Order must contain at least one product', 400);
    }

    const orderItems = [];
    let subtotal = 0;

    for (const item of items) {
      const productId = item.productId || item.product;
      const qty = Number(item.quantity);

      if (!productId || !Number.isInteger(qty) || qty < 1) {
        throw new AppError('Invalid product or quantity in order', 400);
      }

      const updatedProduct = await Product.findOneAndUpdate(
        {
          _id: productId,
          isActive: true,
          stock: { $gte: qty },
        },
        {
          $inc: { stock: -qty, soldCount: qty },
        },
        { new: true }
      );

      if (!updatedProduct) {
        const existing = await Product.findById(productId);
        if (!existing || !existing.isActive) {
          throw new AppError('One of the selected chopons is no longer available', 400);
        }
        throw new AppError(
          `Insufficient stock for "${existing.name}". Available: ${existing.stock}`,
          400
        );
      }

      decrementedItems.push({ productId: updatedProduct._id, qty });

      const effectivePrice =
        updatedProduct.discountPrice &&
        updatedProduct.discountPrice > 0 &&
        updatedProduct.discountPrice < updatedProduct.price
          ? updatedProduct.discountPrice
          : updatedProduct.price;

      subtotal += effectivePrice * qty;

      orderItems.push({
        product: updatedProduct._id,
        name: updatedProduct.name,
        image: updatedProduct.images?.[0]?.url || '',
        priceAtPurchase: effectivePrice,
        quantity: qty,
        size: item.size || '',
        color: item.color || '',
      });
    }

    const orderId = await generateOrderId();

    const order = await Order.create({
      orderId,
      customer: req.user ? req.user._id : null,
      customerInfo: {
        fullName: customerInfo.fullName.trim(),
        phone: customerInfo.phone.trim(),
        address: customerInfo.address.trim(),
        notes: customerInfo.notes ? customerInfo.notes.trim() : '',
      },
      items: orderItems,
      subtotal: Number(subtotal.toFixed(2)),
      totalAmount: Number(subtotal.toFixed(2)),
      status: 'Pending',
    });

    // Send Telegram notification without blocking or failing order creation
    sendOrderTelegramNotification(order).catch(() => {});

    res.status(201).json({ success: true, order });
  } catch (error) {
    // Rollback stock decrements if any error occurred mid-order
    for (const rollback of decrementedItems) {
      await Product.findByIdAndUpdate(rollback.productId, {
        $inc: { stock: rollback.qty, soldCount: -rollback.qty },
      }).catch(() => {});
    }
    next(error);
  }
};

export const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ customer: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    next(error);
  }
};

export const getAllOrders = async (req, res, next) => {
  try {
    const { search, status, page = 1, limit = 20 } = req.query;
    const filter = {};

    if (status && status !== 'all') {
      filter.status = status;
    }

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [
        { orderId: regex },
        { 'customerInfo.fullName': regex },
        { 'customerInfo.phone': regex },
      ];
    }

    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.min(100, Math.max(1, Number(limit) || 20));
    const skip = (pageNum - 1) * limitNum;

    const [orders, total] = await Promise.all([
      Order.find(filter)
        .populate('customer', 'name email phone')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNum),
      Order.countDocuments(filter),
    ]);

    res.json({
      success: true,
      orders,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum),
    });
  } catch (error) {
    next(error);
  }
};

export const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate('customer', 'name email phone');
    if (!order) throw new AppError('Order not found', 404);

    if (req.user.role !== 'admin' && String(order.customer?._id) !== String(req.user._id)) {
      throw new AppError('Access denied', 403);
    }

    res.json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
    if (!validStatuses.includes(status)) {
      throw new AppError('Invalid order status', 400);
    }

    const order = await Order.findById(req.params.id);
    if (!order) throw new AppError('Order not found', 404);

    const prevStatus = order.status;
    order.status = status;
    await order.save();

    // Restore stock if order transitions to Cancelled from a non-cancelled state
    if (prevStatus !== 'Cancelled' && status === 'Cancelled') {
      for (const item of order.items) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: item.quantity, soldCount: -item.quantity },
        }).catch(() => {});
      }
    }

    res.json({ success: true, order });
  } catch (error) {
    next(error);
  }
};
