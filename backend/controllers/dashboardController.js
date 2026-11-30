import Order from '../models/Order.js';
import Product from '../models/Product.js';
import User from '../models/User.js';

export const getDashboardStats = async (_req, res, next) => {
  try {
    const [
      totalOrders,
      pendingOrders,
      deliveredOrders,
      totalProducts,
      totalCustomers,
      revenueAgg,
      recentOrders,
      bestSellingProducts,
      monthlySalesRaw,
    ] = await Promise.all([
      Order.countDocuments(),
      Order.countDocuments({ status: 'Pending' }),
      Order.countDocuments({ status: 'Delivered' }),
      Product.countDocuments(),
      User.countDocuments({ role: 'customer' }),
      Order.aggregate([
        { $match: { status: { $ne: 'Cancelled' } } },
        { $group: { _id: null, totalRevenue: { $sum: '$totalAmount' } } },
      ]),
      Order.find().sort({ createdAt: -1 }).limit(6).populate('customer', 'name email'),
      Product.find().sort({ soldCount: -1 }).limit(5).populate('category', 'name'),
      Order.aggregate([
        { $match: { status: { $ne: 'Cancelled' } } },
        {
          $group: {
            _id: {
              year: { $year: '$createdAt' },
              month: { $month: '$createdAt' },
            },
            revenue: { $sum: '$totalAmount' },
            orders: { $sum: 1 },
          },
        },
        { $sort: { '_id.year': 1, '_id.month': 1 } },
        { $limit: 12 },
      ]),
    ]);

    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthlySales = monthlySalesRaw.map((m) => ({
      label: `${monthNames[m._id.month - 1]} ${m._id.year}`,
      revenue: Number(m.revenue.toFixed(2)),
      orders: m.orders,
    }));

    res.json({
      success: true,
      stats: {
        totalRevenue: Number((revenueAgg[0]?.totalRevenue || 0).toFixed(2)),
        totalOrders,
        pendingOrders,
        deliveredOrders,
        totalProducts,
        totalCustomers,
        recentOrders,
        bestSellingProducts,
        monthlySales,
      },
    });
  } catch (error) {
    next(error);
  }
};
