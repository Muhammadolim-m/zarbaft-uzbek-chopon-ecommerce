import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <p className="font-serif text-7xl sm:text-8xl font-bold text-gold">404</p>
      <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-emerald-deep">
        Page Not Found
      </h1>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 px-7 py-3 rounded-full bg-emerald-royal text-gold text-xs font-semibold uppercase tracking-wider hover:bg-emerald-deep transition"
      >
        <ArrowLeft className="w-4 h-4" />
        {t('checkout.backHome')}
      </Link>
    </div>
  );
}
