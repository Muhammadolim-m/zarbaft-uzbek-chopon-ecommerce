import { useEffect, useState } from 'react';
import { Eye, Search, X } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../../services/api';

const STATUSES = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set('search', search.trim());
      if (statusFilter !== 'all') params.set('status', statusFilter);
      const res = await api.get(`/orders?${params.toString()}`);
      setOrders(res.data.orders || []);
    } catch {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(loadOrders, 250);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, statusFilter]);

  const handleStatusChange = async (orderId, nextStatus) => {
    try {
      const res = await api.put(`/orders/${orderId}/status`, { status: nextStatus });
      toast.success(`Order status updated to ${nextStatus}`);
      setOrders((prev) => prev.map((o) => (o._id === orderId ? res.data.order : o)));
      if (selectedOrder?._id === orderId) setSelectedOrder(res.data.order);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update status');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl font-semibold text-emerald-deep">Orders</h2>
          <p className="text-xs text-emerald-deep/60">Search by Order ID, customer name, or phone</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-emerald-deep/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="CHP-2026-... / Name / Phone"
              className="pl-10 pr-4 py-2 rounded-full bg-white border border-sand text-sm focus:outline-none focus:border-gold"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 rounded-full bg-white border border-sand text-sm focus:outline-none focus:border-gold"
          >
            <option value="all">All Statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-sand overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-cream-warm border-b border-sand text-xs uppercase tracking-wider text-emerald-deep/70">
              <tr>
                <th className="px-5 py-3.5">Order ID</th>
                <th className="px-5 py-3.5">Customer</th>
                <th className="px-5 py-3.5">Phone</th>
                <th className="px-5 py-3.5">Total</th>
                <th className="px-5 py-3.5">Date</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand/50">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-emerald-deep/60">
                    Loading orders...
                  </td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-emerald-deep/60">
                    No orders found.
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order._id} className="hover:bg-cream/50">
                    <td className="px-5 py-4 font-mono font-bold text-emerald-royal">
                      {order.orderId}
                    </td>
                    <td className="px-5 py-4 font-medium">{order.customerInfo?.fullName}</td>
                    <td className="px-5 py-4 text-emerald-deep/75">{order.customerInfo?.phone}</td>
                    <td className="px-5 py-4 font-bold">${Number(order.totalAmount).toFixed(2)}</td>
                    <td className="px-5 py-4 text-xs text-emerald-deep/65">
                      {new Date(order.createdAt).toLocaleString()}
                    </td>
                    <td className="px-5 py-4">
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                        className="px-3 py-1.5 rounded-lg border border-sand bg-cream text-xs font-semibold focus:outline-none focus:border-gold"
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className="p-2 rounded-lg border border-sand hover:border-gold text-emerald-royal"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-emerald-deep/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-sand">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-emerald-deep">
                  Order {selectedOrder.orderId}
                </h3>
                <p className="text-xs text-emerald-deep/60">
                  {new Date(selectedOrder.createdAt).toLocaleString()}
                </p>
              </div>
              <button type="button" onClick={() => setSelectedOrder(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-cream-warm p-4 rounded-xl text-sm">
              <div>
                <p className="text-xs uppercase text-emerald-deep/60 font-semibold">Customer</p>
                <p className="font-semibold">{selectedOrder.customerInfo?.fullName}</p>
                <p>{selectedOrder.customerInfo?.phone}</p>
              </div>
              <div>
                <p className="text-xs uppercase text-emerald-deep/60 font-semibold">
                  Delivery Address
                </p>
                <p>{selectedOrder.customerInfo?.address}</p>
                {selectedOrder.customerInfo?.notes && (
                  <p className="mt-1 text-xs italic text-emerald-deep/70">
                    Note: {selectedOrder.customerInfo.notes}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <h4 className="text-xs uppercase tracking-wider font-semibold text-emerald-deep/70">
                Purchased Items (Prices Preserved at Purchase Time)
              </h4>
              {selectedOrder.items.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl border border-sand/60"
                >
                  <div className="flex items-center gap-3">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                    )}
                    <div>
                      <p className="font-semibold text-sm">{item.name}</p>
                      <p className="text-xs text-emerald-deep/60">
                        Qty: {item.quantity} {item.size ? `· Size: ${item.size}` : ''}{' '}
                        {item.color ? `· Color: ${item.color}` : ''}
                      </p>
                    </div>
                  </div>
                  <div className="text-right text-sm">
                    <p className="text-xs text-emerald-deep/60">
                      ${Number(item.priceAtPurchase).toFixed(2)} each
                    </p>
                    <p className="font-bold text-emerald-royal">
                      ${(item.priceAtPurchase * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-sand flex items-center justify-between">
              <span className="font-serif text-xl font-semibold">Total Amount</span>
              <span className="text-2xl font-bold text-emerald-royal">
                ${Number(selectedOrder.totalAmount).toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
