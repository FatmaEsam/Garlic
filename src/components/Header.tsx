import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, Moon, Sun, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const { currentLanguage, changeLanguage, isRTL } = useLanguage();
  const location = useLocation();

  const toggleLanguage = () => {
    changeLanguage(currentLanguage === 'en' ? 'ar' : 'en');
  };

  const navItems = [
    { path: '/templates', key: 'nav.services' },
    { path: '/why-us', key: 'nav.whyUs' },
    { path: '/work', key: 'nav.work' },
    { path: '/about', key: 'nav.about' },
  ];

  return (
    <header className="fixed w-full top-0 z-50 bg-garlic-white/95 dark:bg-charcoal-black/95 backdrop-blur-sm border-b border-warm-beige dark:border-deep-olive-green">
      <nav className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex-shrink-0">
            <h1 className={`text-2xl font-bold text-deep-olive-green dark:text-garlic-white ${isRTL ? 'text-right' : 'text-left'}`}>
              <span className="text-muted-orange">Garlic</span>
            </h1>
            <p className={`text-xs text-deep-olive-green/70 dark:text-garlic-white/70 ${isRTL ? 'text-right' : 'text-left'}`}>
              Digital Solutions
            </p>
          </Link>

          <div className={`hidden md:flex items-center gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'text-muted-orange'
                    : 'text-deep-olive-green dark:text-garlic-white hover:text-muted-orange'
                }`}
              >
                {t(item.key)}
              </Link>
            ))}
            <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <button
                onClick={toggleLanguage}
                className="p-2 text-deep-olive-green dark:text-garlic-white hover:text-muted-orange transition-colors rounded-lg hover:bg-warm-beige dark:hover:bg-deep-olive-green"
                aria-label="Toggle language"
              >
                <Globe size={20} />
              </button>
              <button
                onClick={toggleTheme}
                className="p-2 text-deep-olive-green dark:text-garlic-white hover:text-muted-orange transition-colors rounded-lg hover:bg-warm-beige dark:hover:bg-deep-olive-green"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </button>
            </div>
            <Link
              to="/contact"
              className={`inline-flex items-center gap-2 bg-muted-orange text-garlic-white px-6 py-2.5 rounded-lg hover:bg-muted-orange/90 transition-all hover:scale-105 font-medium text-sm ${isRTL ? 'flex-row-reverse' : ''}`}
            >
              <span>{t('nav.getStarted')}</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className={`flex items-center gap-3 md:hidden ${isRTL ? 'flex-row-reverse' : ''}`}>
            <button
              onClick={toggleLanguage}
              className="p-2 text-gray-700 dark:text-gray-300"
              aria-label="Toggle language"
            >
              <Globe size={20} />
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 text-gray-700 dark:text-gray-300"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 dark:text-gray-300"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className={`md:hidden pb-6 space-y-4 ${isRTL ? 'text-right' : 'text-left'}`}>
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block text-deep-olive-green dark:text-garlic-white hover:text-muted-orange transition-colors font-medium ${
                  location.pathname === item.path ? 'text-muted-orange' : ''
                }`}
              >
                {t(item.key)}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsMenuOpen(false)}
              className={`flex items-center justify-center gap-2 bg-muted-orange text-garlic-white px-6 py-2.5 rounded-lg hover:bg-muted-orange/90 transition-colors font-medium ${isRTL ? 'flex-row-reverse' : ''}`}
            >
              <span>{t('nav.getStarted')}</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
