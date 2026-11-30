import User from '../models/User.js';
import Order from '../models/Order.js';
import { AppError } from '../middleware/errorHandler.js';

export const getCustomers = async (req, res, next) => {
  try {
    const { search } = req.query;
    const filter = { role: 'customer' };

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [{ name: regex }, { email: regex }, { phone: regex }];
    }

    const customers = await User.find(filter).sort({ createdAt: -1 }).lean();

    const orderStats = await Order.aggregate([
      { $match: { customer: { $ne: null } } },
      {
        $group: {
          _id: '$customer',
          orderCount: { $sum: 1 },
          totalSpent: {
            $sum: {
              $cond: [{ $ne: ['$status', 'Cancelled'] }, '$totalAmount', 0],
            },
          },
        },
      },
    ]);

    const statsMap = new Map(orderStats.map((s) => [String(s._id), s]));
    const enriched = customers.map((c) => {
      const st = statsMap.get(String(c._id));
      return {
        ...c,
        orderCount: st?.orderCount || 0,
        totalSpent: Number((st?.totalSpent || 0).toFixed(2)),
      };
    });

    res.json({ success: true, customers: enriched });
  } catch (error) {
    next(error);
  }
};

export const getCustomerDetails = async (req, res, next) => {
  try {
    const customer = await User.findOne({ _id: req.params.id, role: 'customer' }).lean();
    if (!customer) throw new AppError('Customer not found', 404);

    const orders = await Order.find({ customer: customer._id }).sort({ createdAt: -1 });
    res.json({ success: true, customer, orders });
  } catch (error) {
    next(error);
  }
};
