import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import api from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import ProductCard from '../../components/store/ProductCard';
import { ProductCardSkeleton } from '../../components/common/Skeletons';

const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
const COLORS = ['Emerald', 'Royal Gold', 'Ivory', 'Cream', 'Beige', 'Midnight'];

export default function ShopPage() {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [size, setSize] = useState('');
  const [color, setColor] = useState('');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    api
      .get('/categories')
      .then((res) => setCategories(res.data.categories || []))
      .catch(() => {});
  }, []);

  const fetchProducts = async (targetPage = 1, append = false) => {
    if (append) setLoadingMore(true);
    else setLoading(true);

    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set('search', search.trim());
      if (category && category !== 'all') params.set('category', category);
      if (minPrice) params.set('minPrice', minPrice);
      if (maxPrice) params.set('maxPrice', maxPrice);
      if (size) params.set('size', size);
      if (color) params.set('color', color);
      if (sort) params.set('sort', sort);
      if (searchParams.get('featured') === 'true') params.set('featured', 'true');
      params.set('page', String(targetPage));
      params.set('limit', '12');

      const res = await api.get(`/products?${params.toString()}`);
      const list = res.data.products || [];
      setProducts((prev) => (append ? [...prev, ...list] : list));
      setTotal(res.data.total || 0);
      setPage(res.data.page || 1);
      setTotalPages(res.data.totalPages || 1);
    } catch {
      if (!append) setProducts([]);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts(1, false);
    }, 250);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, category, minPrice, maxPrice, size, color, sort]);

  const resetFilters = () => {
    setSearch('');
    setCategory('all');
    setMinPrice('');
    setMaxPrice('');
    setSize('');
    setColor('');
    setSort('newest');
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-emerald-deep">
          {t('shop.title')}
        </h1>
        <p className="mt-2 text-sm text-emerald-deep/70">{t('shop.subtitle')}</p>
      </div>

      {/* Top Bar: Search + Sort + Mobile Filter Toggle */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between mb-8">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-emerald-deep/50 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('shop.searchPlaceholder')}
            className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white border border-sand text-sm focus:outline-none focus:border-gold"
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setFiltersOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-sand text-sm font-medium text-emerald-deep"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-4 py-2.5 rounded-full bg-white border border-sand text-sm font-medium text-emerald-deep focus:outline-none focus:border-gold"
          >
            <option value="newest">{t('shop.sortNewest')}</option>
            <option value="price_asc">{t('shop.sortPriceAsc')}</option>
            <option value="price_desc">{t('shop.sortPriceDesc')}</option>
            <option value="bestselling">{t('shop.sortBestselling')}</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <aside
          className={`lg:block ${
            filtersOpen ? 'block' : 'hidden'
          } bg-white rounded-2xl border border-sand p-6 h-fit space-y-6`}
        >
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl font-semibold text-emerald-deep">Filters</h3>
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-gold-dark hover:underline flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" />
              {t('shop.resetFilters')}
            </button>
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-2">
              {t('product.category')}
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-sand text-sm bg-cream/40 focus:outline-none focus:border-gold"
            >
              <option value="all">{t('shop.allCategories')}</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-2">
              {t('shop.priceRange')}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                min="0"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder={t('shop.minPrice')}
                className="w-full px-3 py-2 rounded-lg border border-sand text-sm focus:outline-none focus:border-gold"
              />
              <input
                type="number"
                min="0"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder={t('shop.maxPrice')}
                className="w-full px-3 py-2 rounded-lg border border-sand text-sm focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          {/* Size */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-2">
              {t('shop.size')}
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSize('')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold border transition ${
                  size === ''
                    ? 'bg-emerald-royal text-gold border-emerald-royal'
                    : 'border-sand text-emerald-deep hover:border-gold'
                }`}
              >
                {t('shop.all')}
              </button>
              {SIZES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(size === s ? '' : s)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold border transition ${
                    size === s
                      ? 'bg-emerald-royal text-gold border-emerald-royal'
                      : 'border-sand text-emerald-deep hover:border-gold'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Color */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-2">
              {t('shop.color')}
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setColor('')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold border transition ${
                  color === ''
                    ? 'bg-emerald-royal text-gold border-emerald-royal'
                    : 'border-sand text-emerald-deep hover:border-gold'
                }`}
              >
                {t('shop.all')}
              </button>
              {COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(color === c ? '' : c)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold border transition ${
                    color === c
                      ? 'bg-emerald-royal text-gold border-emerald-royal'
                      : 'border-sand text-emerald-deep hover:border-gold'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-3">
          <div className="mb-4 text-xs text-emerald-deep/65">
            {t('shop.showing')} {products.length} {t('shop.of')} {total} {t('shop.productsCount')}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <ProductCardSkeleton key={n} />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white rounded-2xl border border-sand p-12 text-center">
              <p className="font-serif text-2xl text-emerald-deep">{t('shop.noProducts')}</p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 px-6 py-2.5 rounded-full bg-emerald-royal text-gold text-xs font-semibold uppercase tracking-wider"
              >
                {t('shop.resetFilters')}
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>

              {page < totalPages && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    disabled={loadingMore}
                    onClick={() => fetchProducts(page + 1, true)}
                    className="px-8 py-3 rounded-full border border-emerald-royal text-emerald-royal hover:bg-emerald-royal hover:text-gold text-xs font-semibold uppercase tracking-wider transition disabled:opacity-50"
                  >
                    {loadingMore ? '...' : t('shop.loadMore')}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
