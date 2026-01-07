import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../contexts/LanguageContext';

export default function Footer() {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300 py-12 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
            <h3 className="text-2xl font-bold text-white mb-4">
              <span className="text-primary">Garlic</span>
            </h3>
            <p className="text-gray-400">
              Your trusted partner in digital transformation.
            </p>
          </div>
          <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
            <h4 className="text-white font-semibold mb-4">{t('footer.company')}</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="hover:text-primary transition-colors">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link to="/why-us" className="hover:text-primary transition-colors">
                  {t('nav.whyUs')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary transition-colors">
                  {t('footer.contact')}
                </Link>
              </li>
            </ul>
          </div>
          <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
            <h4 className="text-white font-semibold mb-4">{t('footer.services')}</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/templates" className="hover:text-primary transition-colors">
                  {t('templates.title')}
                </Link>
              </li>
              <li>
                <Link to="/custom-projects" className="hover:text-primary transition-colors">
                  {t('customProjects.title')}
                </Link>
              </li>
            </ul>
          </div>
          <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
            <h4 className="text-white font-semibold mb-4">{t('footer.contact')}</h4>
            <ul className="space-y-2 text-gray-400">
              <li>info@garlic.com</li>
              <li>+1 (555) 123-4567</li>
            </ul>
          </div>
        </div>
        <div className={`border-t border-gray-800 pt-8 ${isRTL ? 'text-right' : 'text-left'}`}>
          <p className="text-gray-400">
            © {new Date().getFullYear()} Garlic. {t('footer.rights')}.
          </p>
        </div>
      </div>
    </footer>
  );
}
