import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div>
      <section className="bg-emerald-deep text-cream py-20 uzbek-pattern-bg">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white">
            {t('about.title')}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gold-light">{t('about.subtitle')}</p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="rounded-2xl overflow-hidden border border-sand shadow-lg aspect-[4/5]">
          <img
            src="https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=80"
            alt="ZARBAFT Craftsmanship"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="space-y-6">
          <p className="text-base text-emerald-deep/85 leading-relaxed">{t('about.p1')}</p>
          <p className="text-base text-emerald-deep/85 leading-relaxed">{t('about.p2')}</p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-emerald-royal text-gold text-xs font-semibold uppercase tracking-wider hover:bg-emerald-deep transition"
          >
            {t('hero.cta')} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
