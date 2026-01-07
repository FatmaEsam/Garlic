import { useParams, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ShoppingCart, Check, Download } from 'lucide-react';
import { templates } from '../data/templates';

export default function TemplateDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const isRTL = i18n.language === 'ar';
  
  const template = templates.find(t => t.id === id);

  if (!template) {
    return (
      <div className="min-h-screen pt-24 pb-20 px-6 lg:px-8 flex items-center justify-center">
        <div className={`text-center ${isRTL ? 'text-right' : 'text-left'}`}>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Template not found</h1>
          <Link to="/templates" className="text-primary hover:underline">
            {t('detail.back')} to Templates
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20 px-6 lg:px-8 bg-background-light dark:bg-gray-900 page-transition">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className={`mb-8 inline-flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-primary transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}
        >
          <ArrowLeft size={20} />
          <span>{t('detail.back')}</span>
        </button>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="space-y-4">
            <div className="rounded-xl overflow-hidden shadow-2xl">
              <img
                src={template.image}
                alt={isRTL ? template.titleAr : template.title}
                className="w-full h-full object-cover"
              />
            </div>
            {template.previewUrl && (
              <a
                href={template.previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-secondary text-white text-center py-3 rounded-lg hover:bg-secondary-dark transition-colors font-medium"
              >
                {t('templates.preview')} Live Demo
              </a>
            )}
          </div>

          {/* Details */}
          <div className={`space-y-6 ${isRTL ? 'text-right' : 'text-left'}`}>
            <div>
              <span className="text-sm text-primary font-medium">
                {isRTL ? template.categoryAr : template.category}
              </span>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mt-2 mb-4">
                {isRTL ? template.titleAr : template.title}
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                {isRTL ? template.descriptionAr : template.description}
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-4xl font-bold text-primary">${template.price}</span>
                <span className="text-gray-500 dark:text-gray-400">one-time</span>
              </div>
              <div className="space-y-3">
                <button className="w-full bg-primary text-white py-3 rounded-lg hover:bg-primary-dark transition-colors font-medium flex items-center justify-center gap-2">
                  <ShoppingCart size={20} />
                  {t('templates.buyNow')}
                </button>
                <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white py-3 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-medium flex items-center justify-center gap-2">
                  <Download size={20} />
                  {t('templates.download')}
                </button>
              </div>
            </div>

            {/* Features */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                {t('templates.features')}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {(isRTL ? template.featuresAr : template.features).map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                    <Check size={20} className="text-primary flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

