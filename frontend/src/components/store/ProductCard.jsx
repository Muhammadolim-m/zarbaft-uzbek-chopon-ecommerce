import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { toast } from 'react-toastify';
import { useCart, getEffectivePrice } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useLanguage } from '../../context/LanguageContext';

const FALLBACK_IMG =
  'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { t } = useLanguage();

  const liked = isInWishlist(product._id);
  const effectivePrice = getEffectivePrice(product);
  const hasDiscount =
    product.discountPrice && product.discountPrice > 0 && product.discountPrice < product.price;
  const outOfStock = product.stock <= 0;

  const handleQuickAdd = (e) => {
    e.preventDefault();
    if (outOfStock) return;
    addToCart(product, 1, product.sizes?.[0] || '', product.colors?.[0] || '');
    toast.success(`${product.name} — ${t('product.addedToCart')}`);
  };

  const handleWishlist = async (e) => {
    e.preventDefault();
    try {
      await toggleWishlist(product);
    } catch {
      toast.error('Could not update wishlist');
    }
  };

  return (
    <div className="group bg-white rounded-2xl border border-sand/70 overflow-hidden shadow-sm hover:shadow-xl hover:border-gold/50 transition-all duration-300 flex flex-col">
      <Link to={`/product/${product._id}`} className="relative aspect-[3/4] overflow-hidden bg-cream-warm block">
        <img
          src={product.images?.[0]?.url || FALLBACK_IMG}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isFeatured && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-emerald-royal/90 text-gold backdrop-blur-sm">
              {t('shop.featured')}
            </span>
          )}
          {hasDiscount && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-gold text-emerald-deep">
              {t('shop.sale')}
            </span>
          )}
          {outOfStock && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-red-700/90 text-white">
              {t('shop.outOfStock')}
            </span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label="Toggle wishlist"
          className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md transition-all ${
            liked
              ? 'bg-emerald-royal text-gold shadow-md'
              : 'bg-white/85 text-emerald-deep hover:bg-emerald-royal hover:text-gold'
          }`}
        >
          <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
        </button>

        {/* Quick Add Overlay */}
        {!outOfStock && (
          <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <button
              type="button"
              onClick={handleQuickAdd}
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-royal/95 hover:bg-emerald-deep text-cream text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg backdrop-blur-sm"
            >
              <ShoppingBag className="w-4 h-4 text-gold" />
              {t('shop.addToCart')}
            </button>
          </div>
        )}
      </Link>

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-gold-dark font-semibold">
            {product.category?.name || 'Chopon'}
          </p>
          <Link to={`/product/${product._id}`}>
            <h3 className="mt-1 font-serif text-xl font-semibold text-emerald-deep group-hover:text-emerald-luxury transition line-clamp-1">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="mt-3 flex items-baseline justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-emerald-royal">${effectivePrice.toFixed(2)}</span>
            {hasDiscount && (
              <span className="text-sm text-emerald-deep/45 line-through">
                ${Number(product.price).toFixed(2)}
              </span>
            )}
          </div>
          {product.sizes?.length > 0 && (
            <span className="text-xs text-emerald-deep/60">{product.sizes.join(' · ')}</span>
          )}
        </div>
      </div>
    </div>
  );
}
