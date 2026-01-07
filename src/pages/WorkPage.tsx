import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Lightbulb, TrendingUp } from 'lucide-react';
import { projects } from '../data/projects';

export default function WorkPage() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const templateBasedProjects = projects.filter(p => p.isTemplateBased);
  const customProjects = projects.filter(p => !p.isTemplateBased);

  return (
    <div className="min-h-screen pt-24 pb-20 px-6 lg:px-8 bg-garlic-white dark:bg-charcoal-black page-transition">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 ${isRTL ? 'text-right' : 'text-left'}`}>
          <h1 className="text-5xl font-bold text-deep-olive-green dark:text-garlic-white mb-4">
            {isRTL ? 'أعمالنا' : 'Our Work'}
          </h1>
          <p className="text-xl text-deep-olive-green/70 dark:text-garlic-white/70">
            {isRTL 
              ? 'مشاريع حقيقية لعملاء حقيقيين. من القوالب الجاهزة إلى الحلول المخصصة بالكامل.'
              : 'Real projects for real clients. From ready-made templates to fully custom solutions.'
            }
          </p>
        </div>

        {/* Template-based Projects Section */}
        <section className="mb-20">
          <div className={`mb-8 ${isRTL ? 'text-right' : 'text-left'}`}>
            <h2 className="text-4xl font-bold text-deep-olive-green dark:text-garlic-white mb-4">
              {isRTL ? 'مشاريع قائمة على القوالب' : 'Template-based Projects'}
            </h2>
            <p className="text-lg text-deep-olive-green/70 dark:text-garlic-white/70">
              {isRTL 
                ? 'مشاريع تم بناؤها من قوالب جاهزة مع تخصيصات حسب احتياجات العميل'
                : 'Projects built from ready-made templates with customizations based on client needs'
              }
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {templateBasedProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white dark:bg-deep-olive-green rounded-xl shadow-lg hover:shadow-2xl transition-all overflow-hidden"
              >
                <Link to={`/custom-projects/${project.id}`}>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={project.image}
                      alt={isRTL ? project.titleAr : project.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                </Link>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-sage-green/20 text-sage-green px-3 py-1 rounded-full text-xs font-medium">
                      {isRTL ? 'قائم على القالب' : 'Template-based'}
                    </span>
                    <span className="text-sm text-deep-olive-green/70 dark:text-garlic-white/70">
                      {isRTL ? project.industryAr : project.industry}
                    </span>
                  </div>
                  <Link to={`/custom-projects/${project.id}`}>
                    <h3 className="text-2xl font-bold text-deep-olive-green dark:text-garlic-white mb-3 hover:text-muted-orange transition-colors">
                      {isRTL ? project.titleAr : project.title}
                    </h3>
                  </Link>
                  
                  {project.goal && (
                    <div className={`mb-4 ${isRTL ? 'text-right' : 'text-left'}`}>
                      <div className="flex items-start gap-2 mb-2">
                        <Target size={18} className="text-muted-orange mt-1 flex-shrink-0" />
                        <div>
                          <div className="text-sm font-semibold text-deep-olive-green dark:text-garlic-white mb-1">
                            {isRTL ? 'الهدف' : 'Goal'}
                          </div>
                          <div className="text-sm text-deep-olive-green/70 dark:text-garlic-white/70">
                            {isRTL ? project.goalAr : project.goal}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {project.solution && (
                    <div className={`mb-4 ${isRTL ? 'text-right' : 'text-left'}`}>
                      <div className="flex items-start gap-2 mb-2">
                        <Lightbulb size={18} className="text-sage-green mt-1 flex-shrink-0" />
                        <div>
                          <div className="text-sm font-semibold text-deep-olive-green dark:text-garlic-white mb-1">
                            {isRTL ? 'الحل' : 'Solution'}
                          </div>
                          <div className="text-sm text-deep-olive-green/70 dark:text-garlic-white/70">
                            {isRTL ? project.solutionAr : project.solution}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className={`mb-4 ${isRTL ? 'text-right' : 'text-left'}`}>
                    <div className="flex items-start gap-2 mb-2">
                      <TrendingUp size={18} className="text-muted-orange mt-1 flex-shrink-0" />
                      <div>
                        <div className="text-sm font-semibold text-deep-olive-green dark:text-garlic-white mb-1">
                          {isRTL ? 'النتيجة' : 'Result'}
                        </div>
                        <div className="space-y-1">
                          {(isRTL ? project.resultsAr : project.results).map((result, idx) => (
                            <div key={idx} className="text-sm text-deep-olive-green/70 dark:text-garlic-white/70">
                              • {result}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <Link
                    to={`/custom-projects/${project.id}`}
                    className={`inline-flex items-center gap-2 text-muted-orange hover:text-muted-orange/80 font-medium ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <span>{isRTL ? 'عرض المشروع الكامل' : 'View Full Project'}</span>
                    <ArrowRight size={16} className={isRTL ? 'rotate-180' : ''} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Fully Custom Projects Section */}
        <section className="mb-20">
          <div className={`mb-8 ${isRTL ? 'text-right' : 'text-left'}`}>
            <h2 className="text-4xl font-bold text-deep-olive-green dark:text-garlic-white mb-4">
              {isRTL ? 'مشاريع مخصصة بالكامل' : 'Fully Custom Projects'}
            </h2>
            <p className="text-lg text-deep-olive-green/70 dark:text-garlic-white/70">
              {isRTL 
                ? 'مشاريع تم بناؤها من الصفر وفقًا لاحتياجات العميل الفريدة'
                : 'Projects built from scratch according to unique client requirements'
              }
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {customProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white dark:bg-deep-olive-green rounded-xl shadow-lg hover:shadow-2xl transition-all overflow-hidden"
              >
                <Link to={`/custom-projects/${project.id}`}>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={project.image}
                      alt={isRTL ? project.titleAr : project.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                </Link>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-muted-orange/20 text-muted-orange px-3 py-1 rounded-full text-xs font-medium">
                      {isRTL ? 'مخصص بالكامل' : 'Fully Custom'}
                    </span>
                    <span className="text-sm text-deep-olive-green/70 dark:text-garlic-white/70">
                      {isRTL ? project.industryAr : project.industry}
                    </span>
                  </div>
                  <Link to={`/custom-projects/${project.id}`}>
                    <h3 className="text-2xl font-bold text-deep-olive-green dark:text-garlic-white mb-3 hover:text-muted-orange transition-colors">
                      {isRTL ? project.titleAr : project.title}
                    </h3>
                  </Link>
                  
                  {project.goal && (
                    <div className={`mb-4 ${isRTL ? 'text-right' : 'text-left'}`}>
                      <div className="flex items-start gap-2 mb-2">
                        <Target size={18} className="text-muted-orange mt-1 flex-shrink-0" />
                        <div>
                          <div className="text-sm font-semibold text-deep-olive-green dark:text-garlic-white mb-1">
                            {isRTL ? 'الهدف' : 'Goal'}
                          </div>
                          <div className="text-sm text-deep-olive-green/70 dark:text-garlic-white/70">
                            {isRTL ? project.goalAr : project.goal}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {project.solution && (
                    <div className={`mb-4 ${isRTL ? 'text-right' : 'text-left'}`}>
                      <div className="flex items-start gap-2 mb-2">
                        <Lightbulb size={18} className="text-sage-green mt-1 flex-shrink-0" />
                        <div>
                          <div className="text-sm font-semibold text-deep-olive-green dark:text-garlic-white mb-1">
                            {isRTL ? 'الحل' : 'Solution'}
                          </div>
                          <div className="text-sm text-deep-olive-green/70 dark:text-garlic-white/70">
                            {isRTL ? project.solutionAr : project.solution}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className={`mb-4 ${isRTL ? 'text-right' : 'text-left'}`}>
                    <div className="flex items-start gap-2 mb-2">
                      <TrendingUp size={18} className="text-muted-orange mt-1 flex-shrink-0" />
                      <div>
                        <div className="text-sm font-semibold text-deep-olive-green dark:text-garlic-white mb-1">
                          {isRTL ? 'النتيجة' : 'Result'}
                        </div>
                        <div className="space-y-1">
                          {(isRTL ? project.resultsAr : project.results).map((result, idx) => (
                            <div key={idx} className="text-sm text-deep-olive-green/70 dark:text-garlic-white/70">
                              • {result}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <Link
                    to={`/custom-projects/${project.id}`}
                    className={`inline-flex items-center gap-2 text-muted-orange hover:text-muted-orange/80 font-medium ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <span>{isRTL ? 'عرض المشروع الكامل' : 'View Full Project'}</span>
                    <ArrowRight size={16} className={isRTL ? 'rotate-180' : ''} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className={`text-center bg-gradient-to-r from-muted-orange/10 to-sage-green/10 dark:from-muted-orange/20 dark:to-sage-green/20 p-12 rounded-xl ${isRTL ? 'text-right' : 'text-left'}`}>
          <h2 className="text-3xl font-bold text-deep-olive-green dark:text-garlic-white mb-4">
            {isRTL ? 'جاهز لبدء مشروعك؟' : 'Ready to Start Your Project?'}
          </h2>
          <p className="text-lg text-deep-olive-green/70 dark:text-garlic-white/70 mb-6">
            {isRTL 
              ? 'سواء كنت تريد قالبًا جاهزًا أو حلًا مخصصًا، نحن هنا لمساعدتك'
              : 'Whether you want a ready-made template or a custom solution, we\'re here to help'
            }
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              to="/templates"
              className="bg-sage-green text-garlic-white px-8 py-3 rounded-lg hover:bg-sage-green/90 transition-colors font-medium"
            >
              {isRTL ? 'تصفح القوالب' : 'Browse Templates'}
            </Link>
            <Link
              to="/custom-projects"
              className="bg-muted-orange text-garlic-white px-8 py-3 rounded-lg hover:bg-muted-orange/90 transition-colors font-medium"
            >
              {isRTL ? 'مشروع مخصص' : 'Custom Project'}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}


