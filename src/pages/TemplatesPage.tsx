import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingCart, Eye } from 'lucide-react';
import { templates, Template } from '../data/templates';

export default function TemplatesPage() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('all');

  const categories = [
    { value: 'all', label: isRTL ? 'الكل' : 'All', labelAr: 'الكل' },
    { value: 'Business', label: 'Business', labelAr: 'أعمال' },
    { value: 'E-commerce', label: 'E-commerce', labelAr: 'تجارة إلكترونية' },
    { value: 'Personal/Portfolio', label: 'Personal / Portfolio', labelAr: 'شخصي / محفظة أعمال' },
  ];

  const languages = [
    { value: 'all', label: isRTL ? 'الكل' : 'All', labelAr: 'الكل' },
    { value: 'Arabic', label: 'Arabic', labelAr: 'عربي' },
    { value: 'English', label: 'English', labelAr: 'إنجليزي' },
    { value: 'Both', label: 'Both', labelAr: 'كلاهما' },
  ];

  const filteredTemplates = templates.filter(template => {
    const categoryMatch = selectedCategory === 'all' || 
      template.category === selectedCategory || 
      template.categoryAr === selectedCategory;
    
    const languageMatch = selectedLanguage === 'all' || 
      template.language === selectedLanguage || 
      template.languageAr === selectedLanguage;
    
    return categoryMatch && languageMatch;
  });

  return (
    <div className="min-h-screen pt-24 pb-20 px-6 lg:px-8 bg-garlic-white dark:bg-charcoal-black page-transition">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className={`mb-12 ${isRTL ? 'text-right' : 'text-left'}`}>
          <h1 className="text-5xl font-bold text-deep-olive-green dark:text-garlic-white mb-4">
            {isRTL ? 'القوالب الجاهزة' : 'Templates'}
          </h1>
          <p className="text-lg text-deep-olive-green/70 dark:text-garlic-white/70">
            {isRTL 
              ? 'مواقع احترافية جاهزة للإطلاق في دقائق'
              : 'Professional websites ready to launch in minutes'
            }
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4">
          {/* Category Filter */}
          <div>
            <h3 className={`text-sm font-semibold text-deep-olive-green dark:text-garlic-white mb-3 ${isRTL ? 'text-right' : 'text-left'}`}>
              {isRTL ? 'الفئة' : 'Category'}
            </h3>
            <div className={`flex flex-wrap gap-4 ${isRTL ? 'justify-end' : 'justify-start'}`}>
              {categories.map((cat) => {
                const isActive = selectedCategory === cat.value;
                return (
                  <button
                    key={cat.value}
                    onClick={() => setSelectedCategory(cat.value)}
                    className={`px-6 py-2 rounded-full font-medium transition-all ${
                      isActive
                        ? 'bg-muted-orange text-garlic-white shadow-lg'
                        : 'bg-white dark:bg-deep-olive-green text-deep-olive-green dark:text-garlic-white hover:bg-warm-beige dark:hover:bg-sage-green/20'
                    }`}
                  >
                    {isRTL ? cat.labelAr : cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Language Filter */}
          <div>
            <h3 className={`text-sm font-semibold text-deep-olive-green dark:text-garlic-white mb-3 ${isRTL ? 'text-right' : 'text-left'}`}>
              {isRTL ? 'اللغة' : 'Language'}
            </h3>
            <div className={`flex flex-wrap gap-4 ${isRTL ? 'justify-end' : 'justify-start'}`}>
              {languages.map((lang) => {
                const isActive = selectedLanguage === lang.value;
                return (
                  <button
                    key={lang.value}
                    onClick={() => setSelectedLanguage(lang.value)}
                    className={`px-6 py-2 rounded-full font-medium transition-all ${
                      isActive
                        ? 'bg-sage-green text-garlic-white shadow-lg'
                        : 'bg-white dark:bg-deep-olive-green text-deep-olive-green dark:text-garlic-white hover:bg-warm-beige dark:hover:bg-sage-green/20'
                    }`}
                  >
                    {isRTL ? lang.labelAr : lang.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Templates Grid */}
        {filteredTemplates.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTemplates.map((template) => (
              <div
                key={template.id}
                className="group bg-white dark:bg-deep-olive-green rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:scale-105"
              >
                <Link to={`/templates/${template.id}`}>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={template.image}
                      alt={isRTL ? template.titleAr : template.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4 bg-muted-orange text-garlic-white px-3 py-1 rounded-full text-sm font-semibold">
                      ${template.price}
                    </div>
                    <div className="absolute top-4 left-4 bg-sage-green/90 text-garlic-white px-3 py-1 rounded-full text-xs font-medium">
                      {isRTL ? template.languageAr : template.language}
                    </div>
                  </div>
                </Link>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-orange font-medium">
                      {isRTL ? template.categoryAr : template.category}
                    </span>
                  </div>
                  <Link to={`/templates/${template.id}`}>
                    <h3 className="text-xl font-bold text-deep-olive-green dark:text-garlic-white mt-2 mb-2 hover:text-muted-orange transition-colors">
                      {isRTL ? template.titleAr : template.title}
                    </h3>
                  </Link>
                  <p className="text-deep-olive-green/70 dark:text-garlic-white/70 text-sm mb-4">
                    {isRTL ? template.descriptionAr : template.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {(isRTL ? template.featuresAr : template.features).slice(0, 3).map((feature, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-warm-beige dark:bg-sage-green/20 text-deep-olive-green dark:text-garlic-white px-2 py-1 rounded"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <Link
                      to={`/templates/${template.id}`}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-warm-beige dark:bg-sage-green/20 text-deep-olive-green dark:text-garlic-white px-4 py-2 rounded-lg hover:bg-sage-green/30 dark:hover:bg-sage-green/30 transition-colors font-medium"
                    >
                      <Eye size={16} />
                      <span>{isRTL ? 'معاينة' : 'Preview'}</span>
                    </Link>
                    <button className="flex-1 inline-flex items-center justify-center gap-2 bg-muted-orange text-garlic-white px-4 py-2 rounded-lg hover:bg-muted-orange/90 transition-colors font-medium">
                      <ShoppingCart size={16} />
                      <span>{isRTL ? 'اشتري' : 'Buy'}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className={`text-center py-12 ${isRTL ? 'text-right' : 'text-left'}`}>
            <p className="text-deep-olive-green/70 dark:text-garlic-white/70">
              {isRTL ? 'لا توجد قوالب متاحة لهذه الفلاتر' : 'No templates available for these filters'}
            </p>
          </div>
        )}

        {/* Smart CTA */}
        <div className={`mt-12 bg-gradient-to-r from-muted-orange/10 to-sage-green/10 dark:from-muted-orange/20 dark:to-sage-green/20 p-8 rounded-xl ${isRTL ? 'text-right' : 'text-left'}`}>
          <h3 className="text-2xl font-bold text-deep-olive-green dark:text-garlic-white mb-3">
            {isRTL ? 'تحتاج تعديلات؟' : 'Need changes?'}
          </h3>
          <p className="text-deep-olive-green/70 dark:text-garlic-white/70 mb-4">
            {isRTL 
              ? 'نحن نخصص هذا القالب لك. احصل على قالب جاهز مع التعديلات التي تحتاجها.'
              : 'We customize this template for you. Get a ready-made template with the changes you need.'
            }
          </p>
          <Link
            to="/custom-projects"
            className={`inline-flex items-center gap-2 text-muted-orange hover:text-muted-orange/80 font-semibold ${isRTL ? 'flex-row-reverse' : ''}`}
          >
            <span>{isRTL ? 'اطلب تخصيص' : 'Request Customization'}</span>
            <ArrowRight size={20} className={isRTL ? 'rotate-180' : ''} />
          </Link>
        </div>
      </div>
    </div>
  );
}
