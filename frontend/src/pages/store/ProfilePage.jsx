import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Package } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export default function ProfilePage() {
  const { user, loading: authLoading } = useAuth();
  const { t } = useLanguage();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    api
      .get('/orders/my-orders')
      .then((res) => setOrders(res.data.orders || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user]);

  if (authLoading) return null;
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="bg-white rounded-2xl border border-sand p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-emerald-deep">{user.name}</h1>
          <p className="text-sm text-emerald-deep/70">{user.email}</p>
          {user.phone && <p className="text-sm text-emerald-deep/70">{user.phone}</p>}
        </div>
        <span className="px-4 py-1.5 rounded-full bg-emerald-royal/10 text-emerald-royal text-xs font-semibold uppercase tracking-wider w-fit">
          {user.role}
        </span>
      </div>

      <div>
        <h2 className="font-serif text-2xl font-semibold text-emerald-deep mb-4">
          {t('auth.myOrders')}
        </h2>

        {loading ? (
          <div className="h-32 bg-white rounded-2xl border border-sand animate-pulse" />
        ) : orders.length === 0 ? (
          <div className="bg-white rounded-2xl border border-sand p-10 text-center">
            <Package className="w-10 h-10 text-gold mx-auto mb-3" />
            <p className="text-sm text-emerald-deep/70">{t('auth.noOrders')}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order._id} className="bg-white rounded-2xl border border-sand p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-sand/60">
                  <div>
                    <span className="font-mono font-bold text-emerald-royal">{order.orderId}</span>
                    <span className="ml-3 text-xs text-emerald-deep/60">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cream-warm text-emerald-deep border border-sand">
                      {order.status}
                    </span>
                    <span className="font-bold text-emerald-royal">
                      ${Number(order.totalAmount).toFixed(2)}
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-sm text-emerald-deep/80">
                      <span>
                        {item.name} × {item.quantity}
                        {item.size ? ` (${item.size})` : ''}
                      </span>
                      <span className="font-medium">
                        ${(item.priceAtPurchase * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
