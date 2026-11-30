import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Heart, Menu, ShoppingBag, User, X, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useLanguage } from '../../context/LanguageContext';
import LanguageSwitcher from '../common/LanguageSwitcher';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const { totalCount } = useCart();
  const { wishlistItems } = useWishlist();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/shop', label: t('nav.shop') },
    { to: '/about', label: t('nav.about') },
    { to: '/contact', label: t('nav.contact') },
  ];

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-sand">
      <div className="uzbek-border-ornament opacity-70" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex flex-col">
            <span className="font-serif text-2xl sm:text-3xl font-bold tracking-[0.18em] text-emerald-royal">
              ZARBAFT
            </span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-gold-dark -mt-1">
              {t('brandTagline')}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium tracking-wide transition-colors ${
                    isActive
                      ? 'text-emerald-royal border-b-2 border-gold pb-1'
                      : 'text-emerald-deep/75 hover:text-emerald-royal'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>

            <Link
              to="/wishlist"
              className="relative p-2 text-emerald-deep hover:text-emerald-royal transition"
              title={t('nav.wishlist')}
            >
              <Heart className="w-5 h-5" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-gold text-emerald-deep text-[10px] font-bold flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              className="relative p-2 text-emerald-deep hover:text-emerald-royal transition"
              title={t('nav.cart')}
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-emerald-royal text-gold text-[10px] font-bold flex items-center justify-center">
                  {totalCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="hidden md:flex items-center gap-2">
                <Link
                  to="/profile"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-sand hover:border-gold text-xs font-semibold text-emerald-deep transition"
                >
                  <User className="w-4 h-4 text-gold-dark" />
                  <span className="max-w-[100px] truncate">{user.name}</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="p-2 text-emerald-deep/70 hover:text-red-600 transition"
                  title={t('nav.logout')}
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-royal text-cream hover:bg-emerald-deep text-xs font-semibold tracking-wider uppercase transition"
              >
                <User className="w-3.5 h-3.5 text-gold" />
                {t('nav.login')}
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden p-2 text-emerald-deep"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-cream border-t border-sand px-4 py-5 space-y-4 animate-fade-up">
          <div className="flex justify-between items-center pb-3 border-b border-sand/60">
            <LanguageSwitcher />
          </div>
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `text-base font-medium py-1 ${
                    isActive ? 'text-emerald-royal font-semibold' : 'text-emerald-deep/80'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
          <div className="pt-3 border-t border-sand/60 flex flex-col gap-2">
            {user ? (
              <>
                <Link
                  to="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="py-2 px-3 rounded-lg bg-cream-warm text-emerald-deep font-medium text-sm"
                >
                  {t('nav.profile')} ({user.name})
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="py-2 px-3 rounded-lg text-left text-red-600 font-medium text-sm"
                >
                  {t('nav.logout')}
                </button>
              </>
            ) : (
              <div className="flex gap-3">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center py-2.5 rounded-lg bg-emerald-royal text-cream text-sm font-semibold"
                >
                  {t('nav.login')}
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center py-2.5 rounded-lg border border-emerald-royal text-emerald-royal text-sm font-semibold"
                >
                  {t('nav.register')}
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
