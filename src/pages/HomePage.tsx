import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { templates } from '../data/templates';
import { projects } from '../data/projects';

export default function HomePage() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const featuredTemplates = templates.slice(0, 3);
  const featuredProjects = projects.slice(0, 2);
  const heroRef = useRef<HTMLElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current && heroRef.current) {
        const scrolled = window.scrollY;
        const heroHeight = heroRef.current.offsetHeight;
        if (scrolled < heroHeight) {
          parallaxRef.current.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen page-transition">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative pt-32 pb-20 px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-garlic-white dark:from-charcoal-black to-warm-beige dark:to-deep-olive-green"
      >
        {/* Parallax Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div 
            ref={parallaxRef}
            className="absolute -top-40 -right-40 w-96 h-96 bg-muted-orange/10 dark:bg-muted-orange/20 rounded-full blur-3xl"
          ></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-sage-green/10 dark:bg-sage-green/20 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-muted-orange/5 dark:bg-muted-orange/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className={`space-y-8 ${isRTL ? 'text-right' : 'text-left'}`}>
              {/* Badge - Fade In */}
              <div className="animate-fade-in-up inline-flex items-center space-x-2 bg-muted-orange/10 dark:bg-muted-orange/20 px-4 py-2 rounded-full border border-muted-orange/20 backdrop-blur-sm">
                <CheckCircle size={16} className="text-muted-orange" />
                <span className="text-sm font-medium text-deep-olive-green dark:text-garlic-white">
                  {t('hero.badge')}
                </span>
              </div>

              {/* Main Hero Message */}
              <h1 className="animate-fade-in-delay-1 text-5xl lg:text-6xl font-bold text-deep-olive-green dark:text-garlic-white leading-tight">
                {isRTL ? (
                  <>
                    مواقع جاهزة أو حلول رقمية مخصصة بالكامل —{' '}
                    <span className="text-muted-orange">مبنية لتنمية عملك</span>
                  </>
                ) : (
                  <>
                    Ready-made websites or fully custom digital solutions —{' '}
                    <span className="text-muted-orange">built to grow your business</span>
                  </>
                )}
              </h1>

              {/* Description */}
              <p className="animate-fade-in-delay-2 text-lg text-deep-olive-green/80 dark:text-garlic-white/80 leading-relaxed max-w-xl">
                {isRTL 
                  ? 'اختر قالبًا جاهزًا وانطلق بسرعة، أو أنشئ حلًا مخصصًا بالكامل. في كلتا الحالتين، موقعك سينمو مع عملك.'
                  : 'Choose a ready-made template and launch fast, or build something fully custom. Either way, your website grows with your business.'
                }
              </p>

              {/* Dual CTA - Critical */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in-delay-3">
                <Link
                  to="/templates"
                  className={`group relative inline-flex items-center justify-center gap-2 bg-sage-green text-garlic-white px-8 py-4 rounded-lg font-medium text-lg shadow-lg overflow-hidden transition-all duration-300 hover:scale-105 ${
                    isRTL ? 'flex-row-reverse' : ''
                  }`}
                >
                  <span className="relative z-10">{isRTL ? 'تصفح القوالب' : 'Browse Templates'}</span>
                  <ArrowRight 
                    size={20} 
                    className={`relative z-10 transition-transform duration-300 ${
                      isRTL ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                    }`}
                  />
                  <div className="absolute inset-0 bg-deep-olive-green transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                </Link>
                <Link
                  to="/custom-projects"
                  className={`group relative inline-flex items-center justify-center gap-2 bg-muted-orange text-garlic-white px-8 py-4 rounded-lg font-medium text-lg shadow-lg overflow-hidden transition-all duration-300 hover:scale-105 ${
                    isRTL ? 'flex-row-reverse' : ''
                  }`}
                >
                  <span className="relative z-10">{isRTL ? 'ابدأ مشروعًا مخصصًا' : 'Start a Custom Project'}</span>
                  <ArrowRight 
                    size={20} 
                    className={`relative z-10 transition-transform duration-300 ${
                      isRTL ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                    }`}
                  />
                  <div className="absolute inset-0 bg-deep-olive-green transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                </Link>
              </div>

              {/* Stats */}
              <div className={`flex items-center gap-12 pt-8 border-t border-warm-beige dark:border-deep-olive-green animate-fade-in-delay-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div>
                  <div className="text-3xl font-bold text-muted-orange">80+</div>
                  <div className="text-sm text-deep-olive-green/70 dark:text-garlic-white/70">{t('hero.startupsLaunched')}</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-muted-orange">2-8 {isRTL ? 'أسابيع' : 'Weeks'}</div>
                  <div className="text-sm text-deep-olive-green/70 dark:text-garlic-white/70">{t('hero.averageLaunch')}</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-muted-orange">100%</div>
                  <div className="text-sm text-deep-olive-green/70 dark:text-garlic-white/70">{t('hero.ownershipTransfer')}</div>
                </div>
              </div>
            </div>

            {/* Right Side Visual */}
            <div className="relative animate-fade-in-delay-2">
              <div className="absolute inset-0 bg-gradient-to-tr from-sage-green/20 to-muted-orange/20 blur-3xl animate-float"></div>
              <div className="relative bg-deep-olive-green dark:bg-charcoal-black rounded-2xl p-8 shadow-2xl border border-sage-green/30">
                <div className="space-y-4">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-muted-orange"></div>
                    <div className="w-3 h-3 rounded-full bg-sage-green"></div>
                    <div className="w-3 h-3 rounded-full bg-warm-beige"></div>
                  </div>
                  <div className="bg-charcoal-black dark:bg-deep-olive-green rounded-lg p-6 space-y-3">
                    <div className="h-4 bg-sage-green/30 rounded w-3/4"></div>
                    <div className="h-4 bg-muted-orange/30 rounded w-full"></div>
                    <div className="h-4 bg-sage-green/30 rounded w-5/6"></div>
                    <div className="grid grid-cols-3 gap-3 pt-4">
                      <div className="h-20 bg-muted-orange/20 rounded"></div>
                      <div className="h-20 bg-sage-green/20 rounded"></div>
                      <div className="h-20 bg-muted-orange/20 rounded"></div>
                    </div>
                  </div>
                  <div className="flex space-x-3">
                    <div className="flex-1 h-12 bg-sage-green/20 rounded-lg"></div>
                    <div className="w-12 h-12 bg-muted-orange/30 rounded-lg"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Preview Section */}
      <section className="py-20 px-6 lg:px-8 bg-garlic-white dark:bg-charcoal-black">
        <div className="max-w-7xl mx-auto">
          <div className={`text-center mb-12 ${isRTL ? 'text-right' : 'text-left'}`}>
            <h2 className="text-4xl font-bold text-deep-olive-green dark:text-garlic-white mb-4">
              {isRTL ? 'ابدأ رحلتك الآن' : 'Start Your Journey'}
            </h2>
            <p className="text-lg text-deep-olive-green/70 dark:text-garlic-white/70">
              {isRTL 
                ? 'اختر المسار الذي يناسب احتياجاتك'
                : 'Choose the path that fits your needs'
              }
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Templates Preview */}
            <Link
              to="/templates"
              className="group bg-white dark:bg-deep-olive-green p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all hover:scale-105"
            >
              <div className={`space-y-4 ${isRTL ? 'text-right' : 'text-left'}`}>
                <div className="text-2xl font-bold text-sage-green mb-2">
                  {isRTL ? 'القوالب الجاهزة' : 'Templates'}
                </div>
                <p className="text-deep-olive-green/70 dark:text-garlic-white/70">
                  {isRTL 
                    ? 'مواقع جاهزة للإطلاق السريع. مثالية للشركات التي تريد الحلول العملية.'
                    : 'Ready-made websites for quick launch. Perfect for businesses that want practical solutions.'
                  }
                </p>
                <div className="flex items-center text-sage-green font-medium">
                  <span>{isRTL ? 'تصفح القوالب' : 'Browse Templates'}</span>
                  <ArrowRight size={16} className={`mr-2 group-hover:translate-x-1 transition-transform ${isRTL ? 'rotate-180' : ''}`} />
                </div>
              </div>
            </Link>

            {/* Custom Projects Preview */}
            <Link
              to="/custom-projects"
              className="group bg-white dark:bg-deep-olive-green p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all hover:scale-105"
            >
              <div className={`space-y-4 ${isRTL ? 'text-right' : 'text-left'}`}>
                <div className="text-2xl font-bold text-muted-orange mb-2">
                  {isRTL ? 'المشاريع المخصصة' : 'Custom Projects'}
                </div>
                <p className="text-deep-olive-green/70 dark:text-garlic-white/70">
                  {isRTL 
                    ? 'حلول مخصصة بالكامل مصممة خصيصًا لاحتياجاتك الفريدة. للعملاء المميزين.'
                    : 'Fully custom solutions tailored to your unique needs. For premium clients.'
                  }
                </p>
                <div className="flex items-center text-muted-orange font-medium">
                  <span>{isRTL ? 'ابدأ مشروعًا مخصصًا' : 'Start Custom Project'}</span>
                  <ArrowRight size={16} className={`mr-2 group-hover:translate-x-1 transition-transform ${isRTL ? 'rotate-180' : ''}`} />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
