import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, Palette, Code, Rocket, Check, X, Calendar, Users, Award, ShoppingCart } from 'lucide-react';
import { projects } from '../data/projects';

export default function CustomProjectsPage() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const customProjects = projects.filter(p => !p.isTemplateBased);

  const processSteps = [
    {
      icon: Search,
      title: isRTL ? 'اكتشف' : 'Discover',
      titleAr: 'اكتشف',
      description: isRTL 
        ? 'نفهم احتياجاتك وأهدافك ونحدد المتطلبات'
        : 'We understand your needs, goals, and requirements',
    },
    {
      icon: Palette,
      title: isRTL ? 'صمم' : 'Design',
      titleAr: 'صمم',
      description: isRTL 
        ? 'نصمم واجهة مستخدم تجربة مستخدم مخصصة لعلامتك التجارية'
        : 'We design custom UI/UX tailored to your brand',
    },
    {
      icon: Code,
      title: isRTL ? 'ابنِ' : 'Build',
      titleAr: 'ابنِ',
      description: isRTL 
        ? 'نبني الحل باستخدام أحدث التقنيات والمعايير'
        : 'We build the solution using latest technologies and standards',
    },
    {
      icon: Rocket,
      title: isRTL ? 'أطلق' : 'Launch',
      titleAr: 'أطلق',
      description: isRTL 
        ? 'نطلق موقعك ونتأكد من أن كل شيء يعمل بسلاسة'
        : 'We launch your site and ensure everything runs smoothly',
    },
  ];

  const comparison = [
    {
      feature: isRTL ? 'الوقت' : 'Time',
      featureAr: 'الوقت',
      template: isRTL ? '2-3 أسابيع' : '2-3 weeks',
      custom: isRTL ? '8-16 أسبوع' : '8-16 weeks',
    },
    {
      feature: isRTL ? 'التكلفة' : 'Cost',
      featureAr: 'التكلفة',
      template: isRTL ? 'منخفضة' : 'Lower',
      custom: isRTL ? 'أعلى' : 'Higher',
    },
    {
      feature: isRTL ? 'التخصيص' : 'Customization',
      featureAr: 'التخصيص',
      template: isRTL ? 'محدود' : 'Limited',
      custom: isRTL ? 'كامل' : 'Full',
    },
    {
      feature: isRTL ? 'المناسب لـ' : 'Best For',
      featureAr: 'المناسب لـ',
      template: isRTL ? 'الشركات الصغيرة والمتوسطة' : 'Small to medium businesses',
      custom: isRTL ? 'الشركات الكبيرة والمشاريع المعقدة' : 'Large companies & complex projects',
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-20 px-6 lg:px-8 bg-garlic-white dark:bg-charcoal-black page-transition">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className={`mb-12 ${isRTL ? 'text-right' : 'text-left'}`}>
          <h1 className="text-5xl font-bold text-deep-olive-green dark:text-garlic-white mb-4">
            {isRTL ? 'المشاريع المخصصة' : 'Custom Projects'}
          </h1>
          <p className="text-lg text-deep-olive-green/70 dark:text-garlic-white/70">
            {isRTL 
              ? 'حلول مخصصة بالكامل مصممة خصيصًا لاحتياجاتك الفريدة'
              : 'Fully custom solutions tailored to your unique needs'
            }
          </p>
        </div>

        {/* What We Build */}
        <section className="mb-16">
          <h2 className={`text-3xl font-bold text-deep-olive-green dark:text-garlic-white mb-8 ${isRTL ? 'text-right' : 'text-left'}`}>
            {isRTL ? 'ما نبنيه' : 'What We Build'}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: isRTL ? 'منصات التجارة الإلكترونية' : 'E-commerce Platforms', icon: ShoppingCart },
              { title: isRTL ? 'أنظمة إدارة' : 'Management Systems', icon: Code },
              { title: isRTL ? 'تطبيقات الويب' : 'Web Applications', icon: Rocket },
              { title: isRTL ? 'منصات تعليمية' : 'Learning Platforms', icon: Award },
              { title: isRTL ? 'أنظمة رعاية صحية' : 'Healthcare Systems', icon: Users },
              { title: isRTL ? 'حلول مالية' : 'Financial Solutions', icon: Calendar },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-deep-olive-green p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all"
              >
                <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
                  <div className="text-2xl font-bold text-muted-orange mb-2">{item.title}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="mb-16">
          <h2 className={`text-3xl font-bold text-deep-olive-green dark:text-garlic-white mb-8 ${isRTL ? 'text-right' : 'text-left'}`}>
            {isRTL ? 'العملية' : 'Process'}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-deep-olive-green p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all"
              >
                <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
                  <div className="bg-muted-orange/10 p-3 rounded-lg w-fit mb-4">
                    <step.icon className="text-muted-orange" size={24} />
                  </div>
                  <div className="text-sm text-muted-orange font-semibold mb-1">
                    {idx + 1}. {isRTL ? step.titleAr : step.title}
                  </div>
                  <p className="text-deep-olive-green/70 dark:text-garlic-white/70 text-sm">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Who This Is For */}
        <section className="mb-16 bg-gradient-to-r from-muted-orange/10 to-sage-green/10 dark:from-muted-orange/20 dark:to-sage-green/20 p-8 rounded-xl">
          <h2 className={`text-3xl font-bold text-deep-olive-green dark:text-garlic-white mb-6 ${isRTL ? 'text-right' : 'text-left'}`}>
            {isRTL ? 'هذا مناسب لـ' : 'Who This Is For'}
          </h2>
          <div className={`grid md:grid-cols-2 gap-6 ${isRTL ? 'text-right' : 'text-left'}`}>
            <div>
              <h3 className="text-xl font-semibold text-deep-olive-green dark:text-garlic-white mb-3">
                {isRTL ? 'الشركات الكبيرة' : 'Large Companies'}
              </h3>
              <p className="text-deep-olive-green/70 dark:text-garlic-white/70">
                {isRTL 
                  ? 'الشركات التي تحتاج حلول معقدة ومخصصة بالكامل'
                  : 'Companies that need complex, fully custom solutions'
                }
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-deep-olive-green dark:text-garlic-white mb-3">
                {isRTL ? 'المشاريع المعقدة' : 'Complex Projects'}
              </h3>
              <p className="text-deep-olive-green/70 dark:text-garlic-white/70">
                {isRTL 
                  ? 'المشاريع التي تحتاج ميزات فريدة وتقنيات متقدمة'
                  : 'Projects that need unique features and advanced technologies'
                }
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-deep-olive-green dark:text-garlic-white mb-3">
                {isRTL ? 'العلامات التجارية المميزة' : 'Premium Brands'}
              </h3>
              <p className="text-deep-olive-green/70 dark:text-garlic-white/70">
                {isRTL 
                  ? 'العلامات التجارية التي تريد تجربة مستخدم فريدة'
                  : 'Brands that want a unique user experience'
                }
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-deep-olive-green dark:text-garlic-white mb-3">
                {isRTL ? 'المشاريع الطويلة الأمد' : 'Long-term Projects'}
              </h3>
              <p className="text-deep-olive-green/70 dark:text-garlic-white/70">
                {isRTL 
                  ? 'المشاريع التي تحتاج صيانة وتطوير مستمر'
                  : 'Projects that need ongoing maintenance and development'
                }
              </p>
            </div>
          </div>
        </section>

        {/* Template vs Custom Comparison */}
        <section className="mb-16">
          <h2 className={`text-3xl font-bold text-deep-olive-green dark:text-garlic-white mb-8 ${isRTL ? 'text-right' : 'text-left'}`}>
            {isRTL ? 'القوالب مقابل المخصص' : 'Template vs Custom'}
          </h2>
          <div className="bg-white dark:bg-deep-olive-green rounded-xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-warm-beige dark:border-sage-green/30">
                    <th className={`px-6 py-4 text-left font-semibold text-deep-olive-green dark:text-garlic-white ${isRTL ? 'text-right' : 'text-left'}`}>
                      {isRTL ? 'الميزة' : 'Feature'}
                    </th>
                    <th className={`px-6 py-4 text-center font-semibold text-sage-green ${isRTL ? 'text-right' : 'text-left'}`}>
                      {isRTL ? 'القوالب' : 'Templates'}
                    </th>
                    <th className={`px-6 py-4 text-center font-semibold text-muted-orange ${isRTL ? 'text-right' : 'text-left'}`}>
                      {isRTL ? 'مخصص' : 'Custom'}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row, idx) => (
                    <tr key={idx} className="border-b border-warm-beige dark:border-sage-green/30">
                      <td className={`px-6 py-4 font-medium text-deep-olive-green dark:text-garlic-white ${isRTL ? 'text-right' : 'text-left'}`}>
                        {isRTL ? row.featureAr : row.feature}
                      </td>
                      <td className={`px-6 py-4 text-center text-deep-olive-green/70 dark:text-garlic-white/70 ${isRTL ? 'text-right' : 'text-left'}`}>
                        {row.template}
                      </td>
                      <td className={`px-6 py-4 text-center text-deep-olive-green/70 dark:text-garlic-white/70 ${isRTL ? 'text-right' : 'text-left'}`}>
                        {row.custom}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Featured Custom Projects */}
        {customProjects.length > 0 && (
          <section className="mb-16">
            <h2 className={`text-3xl font-bold text-deep-olive-green dark:text-garlic-white mb-8 ${isRTL ? 'text-right' : 'text-left'}`}>
              {isRTL ? 'مشاريع مخصصة' : 'Custom Projects'}
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {customProjects.map((project) => (
                <Link
                  key={project.id}
                  to={`/custom-projects/${project.id}`}
                  className="group bg-white dark:bg-deep-olive-green rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:scale-105"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={project.image}
                      alt={isRTL ? project.titleAr : project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-sm text-muted-orange font-medium">
                      {isRTL ? project.industryAr : project.industry}
                    </span>
                    <h3 className="text-xl font-bold text-deep-olive-green dark:text-garlic-white mt-2 mb-2 hover:text-muted-orange transition-colors">
                      {isRTL ? project.titleAr : project.title}
                    </h3>
                    <p className="text-deep-olive-green/70 dark:text-garlic-white/70 text-sm mb-4 line-clamp-2">
                      {isRTL ? project.descriptionAr : project.description}
                    </p>
                    <div className="flex items-center text-muted-orange font-medium">
                      <span>{isRTL ? 'عرض دراسة الحالة' : 'View Case Study'}</span>
                      <ArrowRight size={16} className={`mr-2 group-hover:translate-x-1 transition-transform ${isRTL ? 'rotate-180' : ''}`} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* CTAs */}
        <div className="grid md:grid-cols-2 gap-6">
          <Link
            to="/contact"
            className="bg-muted-orange text-garlic-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all hover:scale-105"
          >
            <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
              <h3 className="text-2xl font-bold mb-3">{isRTL ? 'احجز استشارة مجانية' : 'Book a Free Consultation'}</h3>
              <p className="text-garlic-white/90 mb-4">
                {isRTL 
                  ? 'دعنا نناقش مشروعك ونرى كيف يمكننا مساعدتك'
                  : 'Let\'s discuss your project and see how we can help'
                }
              </p>
              <div className="inline-flex items-center gap-2">
                <span>{isRTL ? 'احجز الآن' : 'Book Now'}</span>
                <ArrowRight size={20} className={isRTL ? 'rotate-180' : ''} />
              </div>
            </div>
          </Link>
          <Link
            to="/contact"
            className="bg-sage-green text-garlic-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all hover:scale-105"
          >
            <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
              <h3 className="text-2xl font-bold mb-3">{isRTL ? 'اطلب عرض سعر' : 'Request a Proposal'}</h3>
              <p className="text-garlic-white/90 mb-4">
                {isRTL 
                  ? 'احصل على عرض سعر مفصل لمشروعك المخصص'
                  : 'Get a detailed proposal for your custom project'
                }
              </p>
              <div className="inline-flex items-center gap-2">
                <span>{isRTL ? 'اطلب الآن' : 'Request Now'}</span>
                <ArrowRight size={20} className={isRTL ? 'rotate-180' : ''} />
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
