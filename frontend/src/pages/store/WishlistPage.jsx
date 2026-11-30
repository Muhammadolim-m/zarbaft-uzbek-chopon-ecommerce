import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useLanguage } from '../../context/LanguageContext';
import ProductCard from '../../components/store/ProductCard';

export default function WishlistPage() {
  const { wishlistItems } = useWishlist();
  const { t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-serif text-4xl font-semibold text-emerald-deep mb-8">
        {t('nav.wishlist')}
      </h1>

      {wishlistItems.length === 0 ? (
        <div className="bg-white rounded-2xl border border-sand p-14 text-center max-w-xl mx-auto">
          <Heart className="w-12 h-12 text-gold mx-auto mb-4" />
          <p className="font-serif text-2xl text-emerald-deep">{t('cart.emptyTitle')}</p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 px-7 py-3 rounded-full bg-emerald-royal text-gold text-xs font-semibold uppercase tracking-wider"
          >
            {t('cart.continueShopping')} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistItems.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
