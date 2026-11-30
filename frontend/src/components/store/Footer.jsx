import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-emerald-deep text-cream/90 border-t-2 border-gold/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-block">
              <h3 className="font-serif text-3xl font-bold tracking-[0.18em] text-gold">
                ZARBAFT
              </h3>
              <p className="text-[11px] uppercase tracking-[0.22em] text-cream/70 mt-1">
                {t('brandTagline')}
              </p>
            </Link>
            <p className="mt-4 text-sm text-cream/75 leading-relaxed">{t('footer.desc')}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-xl font-semibold text-gold mb-4">
              {t('footer.quickLinks')}
            </h4>
            <ul className="space-y-2.5 text-sm text-cream/80">
              <li>
                <Link to="/" className="hover:text-gold transition">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-gold transition">
                  {t('nav.shop')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-gold transition">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-gold transition">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="font-serif text-xl font-semibold text-gold mb-4">
              {t('footer.customerCare')}
            </h4>
            <ul className="space-y-2.5 text-sm text-cream/80">
              <li>
                <Link to="/wishlist" className="hover:text-gold transition">
                  {t('nav.wishlist')}
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-gold transition">
                  {t('nav.cart')}
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-gold transition">
                  {t('nav.profile')}
                </Link>
              </li>
              <li>
                <Link to="/admin/login" className="hover:text-gold transition">
                  {t('nav.admin')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-xl font-semibold text-gold mb-4">
              {t('footer.contactInfo')}
            </h4>
            <ul className="space-y-3 text-sm text-cream/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>Amir Temur Avenue 14, Tashkent, Uzbekistan</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <span>+998 71 200 45 67</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span>atelier@zarbaft.uz</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-cream/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/60">
          <p>© {new Date().getFullYear()} ZARBAFT. {t('footer.rights')}</p>
          <p className="tracking-widest uppercase text-gold/80">Bukhara · Samarkand · Margilan</p>
        </div>
      </div>
    </footer>
  );
}
