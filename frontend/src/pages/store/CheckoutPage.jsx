import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useCart, getEffectivePrice } from '../../context/CartContext';
import { useLanguage } from '../../context/LanguageContext';

export default function CheckoutPage() {
  const { user } = useAuth();
  const { items, subtotal, clearCart, syncCartWithServer } = useCart();
  const { t } = useLanguage();

  const [fullName, setFullName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState(user?.address || '');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  useEffect(() => {
    syncCartWithServer();
  }, [syncCartWithServer]);

  useEffect(() => {
    if (user) {
      if (!fullName) setFullName(user.name || '');
      if (!phone) setPhone(user.phone || '');
      if (!address) setAddress(user.address || '');
    }
  }, [user, fullName, phone, address]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (items.length === 0) return;
    setSubmitting(true);

    try {
      const payload = {
        customerInfo: { fullName, phone, address, notes },
        items: items.map((i) => ({
          productId: i.productId,
          quantity: i.quantity,
          size: i.size,
          color: i.color,
        })),
      };

      const res = await api.post('/orders', payload);
      setConfirmedOrder(res.data.order);
      clearCart();
      toast.success(t('checkout.successTitle'));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="bg-white rounded-3xl border border-gold/40 p-8 sm:p-12 shadow-xl">
          <CheckCircle2 className="w-16 h-16 text-emerald-luxury mx-auto mb-4" />
          <h1 className="font-serif text-4xl font-semibold text-emerald-deep">
            {t('checkout.successTitle')}
          </h1>
          <p className="mt-2 text-sm text-emerald-deep/75">{t('checkout.successDesc')}</p>

          <div className="mt-8 p-5 rounded-2xl bg-cream-warm border border-sand">
            <p className="text-xs uppercase tracking-widest text-gold-dark font-semibold">
              {t('checkout.orderIdLabel')}
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-emerald-royal">
              {confirmedOrder.orderId}
            </p>
            <p className="mt-2 text-sm font-semibold text-emerald-deep">
              {t('cart.total')}: ${Number(confirmedOrder.totalAmount).toFixed(2)}
            </p>
          </div>

          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-emerald-royal text-gold text-xs font-bold uppercase tracking-wider hover:bg-emerald-deep transition"
          >
            {t('checkout.backHome')} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-serif text-4xl font-semibold text-emerald-deep mb-8">
        {t('checkout.title')}
      </h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-sand p-6 sm:p-8 space-y-5">
          <h2 className="font-serif text-2xl font-semibold text-emerald-deep pb-3 border-b border-sand">
            {t('checkout.customerDetails')}
          </h2>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-1.5">
              {t('checkout.fullName')} *
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-sand text-sm focus:outline-none focus:border-gold"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-1.5">
              {t('checkout.phone')} *
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+998 90 123 45 67"
              className="w-full px-4 py-3 rounded-xl border border-sand text-sm focus:outline-none focus:border-gold"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-1.5">
              {t('checkout.address')} *
            </label>
            <textarea
              required
              rows={3}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-sand text-sm focus:outline-none focus:border-gold"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-1.5">
              {t('checkout.notes')}
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-sand text-sm focus:outline-none focus:border-gold"
            />
          </div>
        </div>

        {/* Summary */}
        <div className="bg-white rounded-2xl border border-sand p-6 h-fit space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-emerald-deep pb-3 border-b border-sand">
            {t('checkout.orderSummary')}
          </h2>

          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {items.map((item) => {
              const unitPrice = getEffectivePrice(item);
              return (
                <div
                  key={`${item.productId}-${item.size}-${item.color}`}
                  className="flex justify-between gap-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-emerald-deep">{item.name}</p>
                    <p className="text-xs text-emerald-deep/60">
                      × {item.quantity} {item.size ? `· ${item.size}` : ''}{' '}
                      {item.color ? `· ${item.color}` : ''}
                    </p>
                  </div>
                  <span className="font-semibold text-emerald-royal">
                    ${(unitPrice * item.quantity).toFixed(2)}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-sand flex justify-between items-baseline">
            <span className="font-serif text-xl font-semibold text-emerald-deep">
              {t('cart.total')}
            </span>
            <span className="text-2xl font-bold text-emerald-royal">${subtotal.toFixed(2)}</span>
          </div>

          <button
            type="submit"
            disabled={submitting || items.length === 0}
            className="w-full py-3.5 px-6 rounded-full bg-emerald-royal hover:bg-emerald-deep text-gold text-xs font-bold uppercase tracking-widest transition shadow-md disabled:opacity-50"
          >
            {submitting ? t('checkout.placingOrder') : t('checkout.placeOrder')}
          </button>
        </div>
      </form>
    </div>
  );
}
