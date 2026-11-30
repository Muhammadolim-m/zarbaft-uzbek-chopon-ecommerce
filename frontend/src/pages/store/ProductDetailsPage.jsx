import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, Minus, Plus, ShoppingBag, ArrowLeft, Check } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../../services/api';
import { useCart, getEffectivePrice } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useLanguage } from '../../context/LanguageContext';
import ProductCard from '../../components/store/ProductCard';

const FALLBACK_IMG =
  'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=80';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { t } = useLanguage();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [activeImage, setActiveImage] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/products/${id}`);
        const p = res.data.product;
        setProduct(p);
        setRelated(res.data.relatedProducts || []);
        setActiveImage(p.images?.[0]?.url || FALLBACK_IMG);
        setSelectedSize(p.sizes?.[0] || '');
        setSelectedColor(p.colors?.[0] || '');
        setQuantity(1);
      } catch {
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-pulse">
          <div className="aspect-[3/4] bg-sand/50 rounded-2xl" />
          <div className="space-y-4">
            <div className="h-6 bg-sand/50 rounded w-1/3" />
            <div className="h-12 bg-sand/60 rounded w-3/4" />
            <div className="h-8 bg-sand/50 rounded w-1/4" />
            <div className="h-32 bg-sand/40 rounded w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h2 className="font-serif text-3xl text-emerald-deep">Chopon not found</h2>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-royal text-gold text-xs font-semibold uppercase"
        >
          <ArrowLeft className="w-4 h-4" /> {t('cart.continueShopping')}
        </Link>
      </div>
    );
  }

  const effectivePrice = getEffectivePrice(product);
  const hasDiscount =
    product.discountPrice && product.discountPrice > 0 && product.discountPrice < product.price;
  const liked = isInWishlist(product._id);
  const outOfStock = product.stock <= 0;

  const handleAddToCart = () => {
    if (outOfStock) return;
    addToCart(product, quantity, selectedSize, selectedColor);
    toast.success(`${product.name} — ${t('product.addedToCart')}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <Link
        to="/shop"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 hover:text-emerald-royal mb-8"
      >
        <ArrowLeft className="w-4 h-4" /> {t('nav.shop')}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-white border border-sand shadow-sm">
            <img
              src={activeImage || FALLBACK_IMG}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images?.length > 1 && (
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={img._id || idx}
                  type="button"
                  onClick={() => setActiveImage(img.url)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition ${
                    activeImage === img.url ? 'border-gold shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img.url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">
            {product.category?.name || 'Chopon'}
          </span>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-emerald-deep leading-tight">
            {product.name}
          </h1>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-emerald-royal">
              ${effectivePrice.toFixed(2)}
            </span>
            {hasDiscount && (
              <span className="text-xl text-emerald-deep/45 line-through">
                ${Number(product.price).toFixed(2)}
              </span>
            )}
          </div>

          <p className="mt-6 text-sm sm:text-base text-emerald-deep/80 leading-relaxed">
            {product.description}
          </p>

          <div className="mt-6 pt-6 border-t border-sand space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-emerald-deep/60">{t('product.material')}</span>
              <span className="font-medium text-emerald-deep">{product.material}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-emerald-deep/60">{t('product.availability')}</span>
              <span className={`font-semibold ${outOfStock ? 'text-red-600' : 'text-emerald-luxury'}`}>
                {outOfStock ? t('shop.outOfStock') : `${product.stock} ${t('product.leftInStock')}`}
              </span>
            </div>
          </div>

          {/* Sizes */}
          {product.sizes?.length > 0 && (
            <div className="mt-6">
              <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-2">
                {t('product.selectSize')}
              </label>
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={`min-w-[48px] px-4 py-2 rounded-xl text-xs font-semibold border transition ${
                      selectedSize === s
                        ? 'bg-emerald-royal text-gold border-emerald-royal shadow-sm'
                        : 'bg-white border-sand text-emerald-deep hover:border-gold'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Colors */}
          {product.colors?.length > 0 && (
            <div className="mt-6">
              <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-2">
                {t('product.selectColor')}
              </label>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setSelectedColor(c)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition ${
                      selectedColor === c
                        ? 'bg-emerald-royal text-gold border-emerald-royal shadow-sm'
                        : 'bg-white border-sand text-emerald-deep hover:border-gold'
                    }`}
                  >
                    {selectedColor === c && <Check className="w-3.5 h-3.5" />}
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity & Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center rounded-full border border-sand bg-white px-2 py-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-2 text-emerald-deep hover:text-gold-dark"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center text-sm font-semibold">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(Math.max(1, product.stock), q + 1))}
                className="p-2 text-emerald-deep hover:text-gold-dark"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              disabled={outOfStock}
              onClick={handleAddToCart}
              className="flex-1 min-w-[200px] py-3.5 px-6 rounded-full bg-emerald-royal hover:bg-emerald-deep text-cream font-semibold text-xs uppercase tracking-widest flex items-center justify-center gap-2.5 shadow-lg transition disabled:opacity-50"
            >
              <ShoppingBag className="w-4 h-4 text-gold" />
              {outOfStock ? t('shop.outOfStock') : t('product.addToCart')}
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              className={`p-3.5 rounded-full border transition ${
                liked
                  ? 'bg-emerald-royal text-gold border-emerald-royal'
                  : 'bg-white border-sand text-emerald-deep hover:border-gold'
              }`}
              title={liked ? t('product.removeFromWishlist') : t('product.addToWishlist')}
            >
              <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-20 pt-14 border-t border-sand">
          <h2 className="font-serif text-3xl font-semibold text-emerald-deep mb-8">
            {t('product.relatedTitle')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((item) => (
              <ProductCard key={item._id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
