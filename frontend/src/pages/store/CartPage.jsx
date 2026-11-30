import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useCart, getEffectivePrice } from '../../context/CartContext';
import { useLanguage } from '../../context/LanguageContext';

const FALLBACK_IMG =
  'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=600&q=80';

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, syncCartWithServer, subtotal } = useCart();
  const { t } = useLanguage();

  useEffect(() => {
    syncCartWithServer();
  }, [syncCartWithServer]);

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <div className="w-20 h-20 rounded-full bg-cream-warm border border-sand mx-auto flex items-center justify-center mb-6">
          <ShoppingBag className="w-9 h-9 text-gold-dark" />
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-emerald-deep">
          {t('cart.emptyTitle')}
        </h1>
        <p className="mt-2 text-sm text-emerald-deep/70">{t('cart.emptyDesc')}</p>
        <Link
          to="/shop"
          className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-emerald-royal text-gold text-xs font-semibold uppercase tracking-wider hover:bg-emerald-deep transition"
        >
          {t('cart.continueShopping')} <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-serif text-4xl font-semibold text-emerald-deep mb-8">
        {t('cart.title')}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => {
            const unitPrice = getEffectivePrice(item);
            return (
              <div
                key={`${item.productId}-${item.size}-${item.color}`}
                className="bg-white rounded-2xl border border-sand p-4 sm:p-5 flex flex-col sm:flex-row gap-5 items-start sm:items-center"
              >
                <Link
                  to={`/product/${item.productId}`}
                  className="w-24 h-28 rounded-xl overflow-hidden bg-cream-warm shrink-0"
                >
                  <img
                    src={item.image || FALLBACK_IMG}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <Link
                    to={`/product/${item.productId}`}
                    className="font-serif text-xl font-semibold text-emerald-deep hover:text-emerald-luxury"
                  >
                    {item.name}
                  </Link>
                  <div className="mt-1 flex flex-wrap gap-3 text-xs text-emerald-deep/65">
                    {item.size && <span>{t('shop.size')}: {item.size}</span>}
                    {item.color && <span>{t('shop.color')}: {item.color}</span>}
                  </div>
                  <div className="mt-2 text-base font-bold text-emerald-royal">
                    ${unitPrice.toFixed(2)}
                  </div>
                </div>

                <div className="flex items-center gap-4 self-end sm:self-center">
                  <div className="inline-flex items-center rounded-full border border-sand bg-cream/40 px-2 py-1">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.productId, item.size, item.color, item.quantity - 1)
                      }
                      className="p-1.5 text-emerald-deep hover:text-gold-dark"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.productId, item.size, item.color, item.quantity + 1)
                      }
                      className="p-1.5 text-emerald-deep hover:text-gold-dark"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="w-24 text-right font-bold text-emerald-deep">
                    ${(unitPrice * item.quantity).toFixed(2)}
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId, item.size, item.color)}
                    className="p-2 text-emerald-deep/50 hover:text-red-600 transition"
                    title={t('cart.remove')}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="bg-white rounded-2xl border border-sand p-6 h-fit space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-emerald-deep pb-3 border-b border-sand">
            {t('checkout.orderSummary')}
          </h2>
          <div className="flex justify-between text-sm text-emerald-deep/80">
            <span>{t('cart.subtotal')}</span>
            <span className="font-semibold">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-emerald-deep/80">
            <span>{t('cart.shipping')}</span>
            <span className="font-semibold text-emerald-luxury">{t('cart.free')}</span>
          </div>
          <div className="pt-4 border-t border-sand flex justify-between items-baseline">
            <span className="font-serif text-xl font-semibold text-emerald-deep">
              {t('cart.total')}
            </span>
            <span className="text-2xl font-bold text-emerald-royal">${subtotal.toFixed(2)}</span>
          </div>

          <Link
            to="/checkout"
            className="w-full mt-4 py-3.5 px-6 rounded-full bg-emerald-royal hover:bg-emerald-deep text-gold text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition shadow-md"
          >
            {t('cart.checkoutBtn')} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
