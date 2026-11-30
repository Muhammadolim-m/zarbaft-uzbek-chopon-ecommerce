import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  Clock,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react';
import api from '../../services/api';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/dashboard/stats')
      .then((res) => setStats(res.data.stats))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="h-32 bg-white rounded-2xl border border-sand animate-pulse" />
        ))}
      </div>
    );
  }

  if (!stats) return null;

  const cards = [
    {
      label: 'Total Revenue',
      value: `$${Number(stats.totalRevenue).toFixed(2)}`,
      icon: DollarSign,
      accent: 'bg-emerald-royal text-gold',
    },
    {
      label: 'Total Orders',
      value: stats.totalOrders,
      icon: ShoppingCart,
      accent: 'bg-gold/20 text-gold-dark',
    },
    {
      label: 'Total Products',
      value: stats.totalProducts,
      icon: Package,
      accent: 'bg-emerald-luxury/15 text-emerald-luxury',
    },
    {
      label: 'Total Customers',
      value: stats.totalCustomers,
      icon: Users,
      accent: 'bg-sand/70 text-emerald-deep',
    },
    {
      label: 'Pending Orders',
      value: stats.pendingOrders,
      icon: Clock,
      accent: 'bg-amber-100 text-amber-700',
    },
    {
      label: 'Delivered Orders',
      value: stats.deliveredOrders,
      icon: CheckCircle2,
      accent: 'bg-green-100 text-green-700',
    },
  ];

  const maxRevenue = Math.max(1, ...(stats.monthlySales || []).map((m) => m.revenue));

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {cards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div
              key={i}
              className="bg-white rounded-2xl border border-sand p-6 flex items-center justify-between shadow-sm"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-deep/60">
                  {card.label}
                </p>
                <p className="mt-2 font-serif text-3xl font-bold text-emerald-deep">{card.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.accent}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts & Bestsellers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Revenue Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-sand p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-emerald-deep">
                Monthly Revenue & Sales
              </h2>
              <p className="text-xs text-emerald-deep/60">Live MongoDB order aggregation</p>
            </div>
            <TrendingUp className="w-5 h-5 text-gold-dark" />
          </div>

          {stats.monthlySales?.length === 0 ? (
            <div className="h-48 flex items-center justify-center text-sm text-emerald-deep/60">
              No sales data recorded yet.
            </div>
          ) : (
            <div className="h-56 flex items-end gap-4 pt-6 overflow-x-auto">
              {stats.monthlySales.map((m, idx) => {
                const heightPct = Math.max(8, Math.round((m.revenue / maxRevenue) * 100));
                return (
                  <div key={idx} className="flex-1 min-w-[60px] flex flex-col items-center gap-2">
                    <span className="text-xs font-semibold text-emerald-royal">
                      ${m.revenue.toFixed(0)}
                    </span>
                    <div className="w-full max-w-[44px] bg-cream-warm rounded-t-lg h-36 flex items-end overflow-hidden border border-sand/60">
                      <div
                        className="w-full bg-gradient-to-t from-emerald-royal to-gold transition-all duration-500 rounded-t-lg"
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-medium text-emerald-deep/70 text-center">
                      {m.label}
                    </span>
                    <span className="text-[10px] text-emerald-deep/50">{m.orders} orders</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Best Selling Chopons */}
        <div className="bg-white rounded-2xl border border-sand p-6">
          <h2 className="font-serif text-2xl font-semibold text-emerald-deep mb-4">
            Best-Selling Chopons
          </h2>
          <div className="space-y-4">
            {(stats.bestSellingProducts || []).map((p) => (
              <div key={p._id} className="flex items-center gap-3 pb-3 border-b border-sand/50 last:border-0">
                <img
                  src={
                    p.images?.[0]?.url ||
                    'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=200&q=80'
                  }
                  alt={p.name}
                  className="w-12 h-12 rounded-lg object-cover bg-cream-warm"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-emerald-deep truncate">{p.name}</p>
                  <p className="text-xs text-emerald-deep/60">
                    ${p.discountPrice || p.price} · {p.soldCount} sold
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl border border-sand p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-2xl font-semibold text-emerald-deep">Recent Orders</h2>
          <Link
            to="/admin/orders"
            className="text-xs font-semibold uppercase tracking-wider text-emerald-royal hover:text-gold-dark"
          >
            View All →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-sand text-xs uppercase tracking-wider text-emerald-deep/60">
                <th className="py-3 pr-4">Order ID</th>
                <th className="py-3 pr-4">Customer</th>
                <th className="py-3 pr-4">Date</th>
                <th className="py-3 pr-4">Total</th>
                <th className="py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand/50">
              {(stats.recentOrders || []).map((order) => (
                <tr key={order._id}>
                  <td className="py-3 pr-4 font-mono font-semibold text-emerald-royal">
                    {order.orderId}
                  </td>
                  <td className="py-3 pr-4">{order.customerInfo?.fullName}</td>
                  <td className="py-3 pr-4 text-emerald-deep/70">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-3 pr-4 font-semibold">${Number(order.totalAmount).toFixed(2)}</td>
                  <td className="py-3">
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-cream-warm border border-sand">
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
