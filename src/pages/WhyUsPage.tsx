import { useTranslation } from 'react-i18next';
import { Zap, Award, HeadphonesIcon, Shield, CheckCircle, Clock, Palette, Code } from 'lucide-react';

export default function WhyUsPage() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const whyHybrid = [
    {
      title: isRTL ? 'السرعة + الجودة' : 'Speed + Quality',
      titleAr: 'السرعة + الجودة',
      description: isRTL 
        ? 'احصل على قالب جاهز وانطلق بسرعة، أو أنشئ حلًا مخصصًا عالي الجودة'
        : 'Get a ready template and launch fast, or build a high-quality custom solution',
    },
    {
      title: isRTL ? 'المرونة' : 'Flexibility',
      titleAr: 'المرونة',
      description: isRTL 
        ? 'اختر ما يناسبك: قالب جاهز، تخصيص قالب، أو حل مخصص بالكامل'
        : 'Choose what fits you: ready template, template customization, or fully custom solution',
    },
    {
      title: isRTL ? 'حل واحد لجميع الاحتياجات' : 'One Solution for All Needs',
      titleAr: 'حل واحد لجميع الاحتياجات',
      description: isRTL 
        ? 'لا حاجة للبحث في أماكن متعددة. نحن نقدم كل ما تحتاجه تحت سقف واحد'
        : 'No need to search in multiple places. We offer everything you need under one roof',
    },
  ];

  const process = [
    {
      icon: Clock,
      title: isRTL ? 'اكتشف' : 'Discover',
      titleAr: 'اكتشف',
      description: isRTL 
        ? 'نفهم احتياجاتك ونحدد الحل الأنسب'
        : 'We understand your needs and identify the best solution',
    },
    {
      icon: Palette,
      title: isRTL ? 'صمم' : 'Design',
      titleAr: 'صمم',
      description: isRTL 
        ? 'نصمم الحل المناسب لعلامتك التجارية'
        : 'We design the right solution for your brand',
    },
    {
      icon: Code,
      title: isRTL ? 'ابنِ' : 'Build',
      titleAr: 'ابنِ',
      description: isRTL 
        ? 'نبني باستخدام أحدث التقنيات'
        : 'We build using latest technologies',
    },
    {
      icon: CheckCircle,
      title: isRTL ? 'أطلق' : 'Launch',
      titleAr: 'أطلق',
      description: isRTL 
        ? 'نطلق موقعك ونتأكد من نجاحه'
        : 'We launch your site and ensure its success',
    },
  ];

  const trustSignals = [
    { number: '80+', label: isRTL ? 'مشروع' : 'Projects' },
    { number: '50+', label: isRTL ? 'عميل' : 'Clients' },
    { number: '5+', label: isRTL ? 'سنوات خبرة' : 'Years Experience' },
    { number: '100%', label: isRTL ? 'رضا العملاء' : 'Client Satisfaction' },
  ];

  return (
    <div className="min-h-screen pt-24 pb-20 px-6 lg:px-8 bg-garlic-white dark:bg-charcoal-black page-transition">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 ${isRTL ? 'text-right' : 'text-left'}`}>
          <h1 className="text-5xl font-bold text-deep-olive-green dark:text-garlic-white mb-4">
            {isRTL ? 'لماذا Garlic؟' : 'Why Garlic?'}
          </h1>
          <p className="text-xl text-deep-olive-green/70 dark:text-garlic-white/70">
            {isRTL 
              ? 'ما يميزنا عن الآخرين'
              : 'What sets us apart'
            }
          </p>
        </div>

        {/* Why Templates + Custom Under One Roof */}
        <section className="mb-16">
          <h2 className={`text-3xl font-bold text-deep-olive-green dark:text-garlic-white mb-8 ${isRTL ? 'text-right' : 'text-left'}`}>
            {isRTL ? 'لماذا القوالب + المخصص تحت سقف واحد؟' : 'Why Templates + Custom Under One Roof?'}
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {whyHybrid.map((item, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-deep-olive-green p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all"
              >
                <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
                  <h3 className="text-xl font-bold text-deep-olive-green dark:text-garlic-white mb-3">
                    {isRTL ? item.titleAr : item.title}
                  </h3>
                  <p className="text-deep-olive-green/70 dark:text-garlic-white/70">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Speed + Quality + Flexibility */}
        <section className="mb-16 bg-gradient-to-r from-muted-orange/10 to-sage-green/10 dark:from-muted-orange/20 dark:to-sage-green/20 p-8 rounded-xl">
          <h2 className={`text-3xl font-bold text-deep-olive-green dark:text-garlic-white mb-8 ${isRTL ? 'text-right' : 'text-left'}`}>
            {isRTL ? 'السرعة + الجودة + المرونة' : 'Speed + Quality + Flexibility'}
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className={`bg-white dark:bg-deep-olive-green p-6 rounded-xl ${isRTL ? 'text-right' : 'text-left'}`}>
              <Zap className="text-muted-orange mb-4" size={32} />
              <h3 className="text-xl font-bold text-deep-olive-green dark:text-garlic-white mb-2">
                {isRTL ? 'سرعة' : 'Speed'}
              </h3>
              <p className="text-deep-olive-green/70 dark:text-garlic-white/70">
                {isRTL 
                  ? 'انطلق في أيام، وليس أشهر'
                  : 'Launch in days, not months'
                }
              </p>
            </div>
            <div className={`bg-white dark:bg-deep-olive-green p-6 rounded-xl ${isRTL ? 'text-right' : 'text-left'}`}>
              <Award className="text-sage-green mb-4" size={32} />
              <h3 className="text-xl font-bold text-deep-olive-green dark:text-garlic-white mb-2">
                {isRTL ? 'جودة' : 'Quality'}
              </h3>
              <p className="text-deep-olive-green/70 dark:text-garlic-white/70">
                {isRTL 
                  ? 'تصاميم احترافية تحول الزوار إلى عملاء'
                  : 'Professional designs that convert visitors to customers'
                }
              </p>
            </div>
            <div className={`bg-white dark:bg-deep-olive-green p-6 rounded-xl ${isRTL ? 'text-right' : 'text-left'}`}>
              <Shield className="text-muted-orange mb-4" size={32} />
              <h3 className="text-xl font-bold text-deep-olive-green dark:text-garlic-white mb-2">
                {isRTL ? 'مرونة' : 'Flexibility'}
              </h3>
              <p className="text-deep-olive-green/70 dark:text-garlic-white/70">
                {isRTL 
                  ? 'اختر ما يناسب احتياجاتك'
                  : 'Choose what fits your needs'
                }
              </p>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="mb-16">
          <h2 className={`text-3xl font-bold text-deep-olive-green dark:text-garlic-white mb-8 ${isRTL ? 'text-right' : 'text-left'}`}>
            {isRTL ? 'العملية' : 'Process'}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-deep-olive-green p-6 rounded-xl shadow-lg"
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

        {/* Hidden Message */}
        <section className="mb-16 bg-deep-olive-green dark:bg-charcoal-black p-8 rounded-xl">
          <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
            <p className="text-lg text-garlic-white/90 leading-relaxed">
              {isRTL 
                ? 'إحنا مش بنبيع قوالب وخلاص، ولا بنضيع وقتك في تعقيد. نحن نقدم الحل المناسب في الوقت المناسب.'
                : 'We\'re not just selling templates, nor are we wasting your time with complexity. We provide the right solution at the right time.'
              }
            </p>
          </div>
        </section>

        {/* Trust Signals */}
        <section>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustSignals.map((signal, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-deep-olive-green p-6 rounded-xl shadow-lg text-center"
              >
                <div className="text-4xl font-bold text-muted-orange mb-2">{signal.number}</div>
                <div className="text-sm text-deep-olive-green/70 dark:text-garlic-white/70">
                  {signal.label}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
