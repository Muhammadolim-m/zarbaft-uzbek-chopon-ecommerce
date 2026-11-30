import { useEffect, useState } from 'react';
import { Eye, Search, X } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../../services/api';

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [detail, setDetail] = useState(null);

  const loadCustomers = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/customers?search=${encodeURIComponent(search)}`);
      setCustomers(res.data.customers || []);
    } catch {
      toast.error('Failed to load customers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(loadCustomers, 250);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const viewCustomer = async (id) => {
    try {
      const res = await api.get(`/customers/${id}`);
      setDetail(res.data);
    } catch {
      toast.error('Failed to load customer details');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl font-semibold text-emerald-deep">Customers</h2>
          <p className="text-xs text-emerald-deep/60">Registered patrons & order history</p>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-emerald-deep/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, phone..."
            className="pl-10 pr-4 py-2 rounded-full bg-white border border-sand text-sm focus:outline-none focus:border-gold"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-sand overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-cream-warm border-b border-sand text-xs uppercase tracking-wider text-emerald-deep/70">
              <tr>
                <th className="px-5 py-3.5">Name</th>
                <th className="px-5 py-3.5">Email</th>
                <th className="px-5 py-3.5">Phone</th>
                <th className="px-5 py-3.5">Orders</th>
                <th className="px-5 py-3.5">Total Spent</th>
                <th className="px-5 py-3.5 text-right">History</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand/50">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-emerald-deep/60">
                    Loading customers...
                  </td>
                </tr>
              ) : customers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-emerald-deep/60">
                    No customers found.
                  </td>
                </tr>
              ) : (
                customers.map((c) => (
                  <tr key={c._id} className="hover:bg-cream/50">
                    <td className="px-5 py-4 font-semibold">{c.name}</td>
                    <td className="px-5 py-4">{c.email}</td>
                    <td className="px-5 py-4 text-emerald-deep/75">{c.phone || '—'}</td>
                    <td className="px-5 py-4">{c.orderCount}</td>
                    <td className="px-5 py-4 font-bold text-emerald-royal">
                      ${Number(c.totalSpent).toFixed(2)}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => viewCustomer(c._id)}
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

      {detail && (
        <div className="fixed inset-0 z-50 bg-emerald-deep/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-sand">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-emerald-deep">
                  {detail.customer.name}
                </h3>
                <p className="text-xs text-emerald-deep/65">{detail.customer.email}</p>
              </div>
              <button type="button" onClick={() => setDetail(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <h4 className="text-xs uppercase font-semibold tracking-wider text-emerald-deep/70">
                Order History ({detail.orders.length})
              </h4>
              {detail.orders.length === 0 ? (
                <p className="text-sm text-emerald-deep/60">No orders placed yet.</p>
              ) : (
                detail.orders.map((o) => (
                  <div key={o._id} className="p-3.5 rounded-xl border border-sand flex justify-between text-sm">
                    <div>
                      <p className="font-mono font-bold text-emerald-royal">{o.orderId}</p>
                      <p className="text-xs text-emerald-deep/60">
                        {new Date(o.createdAt).toLocaleDateString()} · {o.status}
                      </p>
                    </div>
                    <span className="font-bold">${Number(o.totalAmount).toFixed(2)}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
