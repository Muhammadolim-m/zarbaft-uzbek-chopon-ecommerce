import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, CheckCircle2, Globe, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import ProductCard from '../../components/store/ProductCard';
import { ProductCardSkeleton } from '../../components/common/Skeletons';

export default function HomePage() {
  const { t } = useLanguage();
  const [featured, setFeatured] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [bestsellers, setBestsellers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [featRes, newRes, bestRes, catRes] = await Promise.all([
          api.get('/products?featured=true&limit=4'),
          api.get('/products?sort=newest&limit=4'),
          api.get('/products?sort=bestselling&limit=4'),
          api.get('/categories'),
        ]);
        setFeatured(featRes.data.products || []);
        setNewArrivals(newRes.data.products || []);
        setBestsellers(bestRes.data.products || []);
        setCategories(catRes.data.categories || []);
      } catch {
        // Handled gracefully with empty states
      } finally {
        setLoading(false);
      }
    };
    fetchHomeData();
  }, []);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    toast.success(t('home.newsletterSuccess'));
    setNewsletterEmail('');
  };

  const renderProductGrid = (items) => {
    if (loading) {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((n) => (
            <ProductCardSkeleton key={n} />
          ))}
        </div>
      );
    }
    if (items.length === 0) return null;
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    );
  };

  const testimonials = [
    {
      name: 'Dilnoza Rahimova',
      city: 'Tashkent',
      text: 'The Zardozi emerald chopon is breathtaking. The silk lining feels weightless and the embroidery is pure museum quality.',
    },
    {
      name: 'Kamronbek Alimov',
      city: 'Samarkand',
      text: 'Ordered for a family celebration—tailoring, packaging, and delivery were impeccable. Truly international luxury.',
    },
    {
      name: 'Elena Volkova',
      city: 'Dubai',
      text: 'I wear my Margilan ikat chopon over eveningwear and receive compliments everywhere. A timeless piece of Uzbek artistry.',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-emerald-deep text-cream overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=1800&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-deep via-emerald-deep/85 to-emerald-deep/40 uzbek-pattern-bg" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
          <div className="max-w-2xl animate-fade-up">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-emerald-royal/60 text-gold text-xs font-semibold uppercase tracking-[0.2em]">
              <Sparkles className="w-3.5 h-3.5" />
              {t('hero.badge')}
            </span>
            <h1 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.1] text-white">
              {t('hero.title')}
            </h1>
            <p className="mt-6 text-base sm:text-lg text-cream/85 leading-relaxed max-w-xl">
              {t('hero.subtitle')}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gold hover:bg-gold-light text-emerald-deep font-semibold text-sm tracking-wider uppercase transition shadow-lg"
              >
                {t('hero.cta')}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-cream/35 hover:border-gold text-cream hover:text-gold font-medium text-sm tracking-wider uppercase transition"
              >
                {t('hero.secondaryCta')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-emerald-deep">
                {t('home.categoriesTitle')}
              </h2>
              <p className="mt-1 text-sm text-emerald-deep/70">{t('home.categoriesSub')}</p>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-royal hover:text-gold-dark transition"
            >
              {t('home.viewAll')} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <Link
                key={cat._id}
                to={`/shop?category=${cat._id}`}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-emerald-deep shadow-md"
              >
                <img
                  src={
                    cat.image?.url ||
                    'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80'
                  }
                  alt={cat.name}
                  className="w-full h-full object-cover opacity-75 group-hover:scale-105 group-hover:opacity-60 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep via-emerald-deep/30 to-transparent" />
                <div className="absolute inset-x-5 bottom-5">
                  <h3 className="font-serif text-2xl font-semibold text-white group-hover:text-gold transition">
                    {cat.name}
                  </h3>
                  {cat.description && (
                    <p className="mt-1 text-xs text-cream/80 line-clamp-2">{cat.description}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured Collection */}
      <section className="bg-cream-warm/70 border-y border-sand/70 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-emerald-deep">
                {t('home.featuredTitle')}
              </h2>
              <p className="mt-1 text-sm text-emerald-deep/70">{t('home.featuredSub')}</p>
            </div>
            <Link
              to="/shop?featured=true"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-royal hover:text-gold-dark transition"
            >
              {t('home.viewAll')} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          {renderProductGrid(featured)}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-emerald-deep">
              {t('home.newArrivalsTitle')}
            </h2>
            <p className="mt-1 text-sm text-emerald-deep/70">{t('home.newArrivalsSub')}</p>
          </div>
          <Link
            to="/shop?sort=newest"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-royal hover:text-gold-dark transition"
          >
            {t('home.viewAll')} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        {renderProductGrid(newArrivals)}
      </section>

      {/* About Brand Editorial */}
      <section className="bg-emerald-deep text-cream uzbek-pattern-bg py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-gold/30 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=80"
              alt="ZARBAFT Craftsmanship"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              {t('home.aboutLabel')}
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight">
              {t('home.aboutTitle')}
            </h2>
            <p className="mt-5 text-base text-cream/80 leading-relaxed">{t('home.aboutText')}</p>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gold text-gold hover:bg-gold hover:text-emerald-deep text-xs font-semibold uppercase tracking-wider transition"
            >
              {t('hero.secondaryCta')} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-emerald-deep">
              {t('home.bestsellersTitle')}
            </h2>
            <p className="mt-1 text-sm text-emerald-deep/70">{t('home.bestsellersSub')}</p>
          </div>
          <Link
            to="/shop?sort=bestselling"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-royal hover:text-gold-dark transition"
          >
            {t('home.viewAll')} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        {renderProductGrid(bestsellers)}
      </section>

      {/* Why Choose Us */}
      <section className="bg-cream-warm border-y border-sand py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-center text-emerald-deep mb-12">
            {t('home.whyTitle')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Award, title: t('home.why1Title'), desc: t('home.why1Desc') },
              { icon: Sparkles, title: t('home.why2Title'), desc: t('home.why2Desc') },
              { icon: Globe, title: t('home.why3Title'), desc: t('home.why3Desc') },
              { icon: ShieldCheck, title: t('home.why4Title'), desc: t('home.why4Desc') },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-sand/80 shadow-sm hover:border-gold transition"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-royal/10 text-emerald-royal flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-gold-dark" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-emerald-deep">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-emerald-deep/70 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-center text-emerald-deep mb-12">
          {t('home.testimonialsTitle')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-7 border border-sand/80 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 text-gold mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-emerald-deep/80 leading-relaxed italic">
                  &ldquo;{item.text}&rdquo;
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-sand/60 flex items-center justify-between">
                <span className="font-serif text-lg font-semibold text-emerald-deep">
                  {item.name}
                </span>
                <span className="text-xs uppercase tracking-widest text-gold-dark">{item.city}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-emerald-royal text-cream py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <CheckCircle2 className="w-8 h-8 text-gold mx-auto mb-3" />
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white">
            {t('home.newsletterTitle')}
          </h2>
          <p className="mt-2 text-sm text-cream/80">{t('home.newsletterDesc')}</p>
          <form
            onSubmit={handleNewsletter}
            className="mt-7 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder={t('home.newsletterPlaceholder')}
              className="flex-1 px-4 py-3 rounded-full bg-white text-emerald-deep text-sm focus:outline-none focus:ring-2 focus:ring-gold"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-gold hover:bg-gold-light text-emerald-deep text-xs font-bold uppercase tracking-wider transition"
            >
              {t('home.newsletterBtn')}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
