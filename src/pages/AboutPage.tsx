import { useTranslation } from 'react-i18next';
import { Target, Eye, Sparkles } from 'lucide-react';

export default function AboutPage() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  return (
    <div className="min-h-screen pt-24 pb-20 px-6 lg:px-8 bg-garlic-white dark:bg-charcoal-black page-transition">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 ${isRTL ? 'text-right' : 'text-left'}`}>
          <h1 className="text-5xl font-bold text-deep-olive-green dark:text-garlic-white mb-4">
            {isRTL ? 'عن Garlic' : 'About Garlic'}
          </h1>
          <p className="text-xl text-deep-olive-green/70 dark:text-garlic-white/70">
            {isRTL 
              ? 'شريكك الموثوق في التحول الرقمي'
              : 'Your trusted partner in digital transformation'
            }
          </p>
        </div>

        {/* Vision */}
        <section className="mb-12">
          <div className="bg-white dark:bg-deep-olive-green p-8 rounded-xl shadow-lg">
            <div className={`flex items-start gap-4 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className="bg-muted-orange/10 p-3 rounded-lg">
                <Eye className="text-muted-orange" size={24} />
              </div>
              <div className={`flex-1 ${isRTL ? 'text-right' : 'text-left'}`}>
                <h2 className="text-2xl font-bold text-deep-olive-green dark:text-garlic-white mb-3">
                  {isRTL ? 'رؤيتنا' : 'Vision'}
                </h2>
                <p className="text-deep-olive-green/70 dark:text-garlic-white/70 leading-relaxed">
                  {isRTL 
                    ? 'أن نكون المنصة الرائدة للوجود الرقمي، الجمع بين السرعة والجودة. نحن نؤمن بأن كل عمل يحتاج حلًا رقميًا، سواء كان قالبًا جاهزًا أو حلًا مخصصًا بالكامل.'
                    : 'To be the leading platform for digital presence, combining speed with quality. We believe every business needs a digital solution, whether it\'s a ready-made template or a fully custom solution.'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How Garlic Started */}
        <section className="mb-12">
          <div className="bg-white dark:bg-deep-olive-green p-8 rounded-xl shadow-lg">
            <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
              <h2 className="text-2xl font-bold text-deep-olive-green dark:text-garlic-white mb-3">
                {isRTL ? 'كيف بدأت Garlic' : 'How Garlic Started'}
              </h2>
              <p className="text-deep-olive-green/70 dark:text-garlic-white/70 leading-relaxed mb-4">
                {isRTL 
                  ? 'بدأنا Garlic لأننا لاحظنا فجوة في السوق: الشركات إما تضطر لشراء قوالب جاهزة قد لا تناسبها تمامًا، أو تنتظر شهورًا للحصول على حل مخصص. قررنا الجمع بين الاثنين.'
                  : 'We started Garlic because we noticed a gap in the market: companies either had to buy ready-made templates that might not fit perfectly, or wait months for a custom solution. We decided to combine both.'
                }
              </p>
              <p className="text-deep-olive-green/70 dark:text-garlic-white/70 leading-relaxed">
                {isRTL 
                  ? 'اليوم، نحن منصة هجينة تقدم القوالب الجاهزة والحلول المخصصة تحت سقف واحد، مما يمنح عملاءنا المرونة والسرعة التي يحتاجونها.'
                  : 'Today, we\'re a hybrid platform offering both ready-made templates and custom solutions under one roof, giving our clients the flexibility and speed they need.'
                }
              </p>
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="mb-12">
          <h2 className={`text-3xl font-bold text-deep-olive-green dark:text-garlic-white mb-6 ${isRTL ? 'text-right' : 'text-left'}`}>
            {isRTL ? 'فلسفتنا' : 'Philosophy'}
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-deep-olive-green p-6 rounded-xl shadow-lg">
              <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
                <div className="bg-sage-green/10 p-3 rounded-lg w-fit mb-4">
                  <Sparkles className="text-sage-green" size={24} />
                </div>
                <h3 className="text-xl font-bold text-deep-olive-green dark:text-garlic-white mb-2">
                  {isRTL ? 'الوضوح' : 'Clarity'}
                </h3>
                <p className="text-deep-olive-green/70 dark:text-garlic-white/70 text-sm">
                  {isRTL 
                    ? 'نؤمن بالشفافية والوضوح في كل ما نفعله'
                    : 'We believe in transparency and clarity in everything we do'
                  }
                </p>
              </div>
            </div>
            <div className="bg-white dark:bg-deep-olive-green p-6 rounded-xl shadow-lg">
              <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
                <div className="bg-muted-orange/10 p-3 rounded-lg w-fit mb-4">
                  <Target className="text-muted-orange" size={24} />
                </div>
                <h3 className="text-xl font-bold text-deep-olive-green dark:text-garlic-white mb-2">
                  {isRTL ? 'السرعة' : 'Speed'}
                </h3>
                <p className="text-deep-olive-green/70 dark:text-garlic-white/70 text-sm">
                  {isRTL 
                    ? 'نقدر وقتك ونعمل بسرعة دون التضحية بالجودة'
                    : 'We value your time and work fast without sacrificing quality'
                  }
                </p>
              </div>
            </div>
            <div className="bg-white dark:bg-deep-olive-green p-6 rounded-xl shadow-lg">
              <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
                <div className="bg-sage-green/10 p-3 rounded-lg w-fit mb-4">
                  <Eye className="text-sage-green" size={24} />
                </div>
                <h3 className="text-xl font-bold text-deep-olive-green dark:text-garlic-white mb-2">
                  {isRTL ? 'النتائج' : 'Results'}
                </h3>
                <p className="text-deep-olive-green/70 dark:text-garlic-white/70 text-sm">
                  {isRTL 
                    ? 'نركز على النتائج ونجاح عملائنا'
                    : 'We focus on results and our clients\' success'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
