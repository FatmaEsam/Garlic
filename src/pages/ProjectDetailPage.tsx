import { useParams, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Calendar, Building2, Code, Check } from 'lucide-react';
import { projects } from '../data/projects';

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const isRTL = i18n.language === 'ar';
  
  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen pt-24 pb-20 px-6 lg:px-8 flex items-center justify-center">
        <div className={`text-center ${isRTL ? 'text-right' : 'text-left'}`}>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Project not found</h1>
          <Link to="/custom-projects" className="text-primary hover:underline">
            {t('detail.back')} to Projects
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

        {/* Hero Image */}
        <div className="mb-12 rounded-xl overflow-hidden shadow-2xl">
          <img
            src={project.image}
            alt={isRTL ? project.titleAr : project.title}
            className="w-full h-96 object-cover"
          />
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
              <span className="text-sm text-primary font-medium">
                {isRTL ? project.industryAr : project.industry}
              </span>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mt-2 mb-4">
                {isRTL ? project.titleAr : project.title}
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                {isRTL ? project.descriptionAr : project.description}
              </p>
            </div>

            {/* Case Study */}
            <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                {t('detail.overview')}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {isRTL ? project.caseStudyAr : project.caseStudy}
              </p>
            </div>

            {/* Results */}
            <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Results
              </h2>
              <div className="space-y-3">
                {(isRTL ? project.resultsAr : project.results).map((result, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                    <Check size={20} className="text-primary flex-shrink-0 mt-1" />
                    <span>{result}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Gallery */}
            {project.images.length > 1 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {t('detail.gallery')}
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {project.images.slice(1).map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt={`${isRTL ? project.titleAr : project.title} - ${idx + 2}`}
                      className="w-full h-48 object-cover rounded-lg shadow-lg"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg space-y-4">
              <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                <Building2 size={20} className="text-primary" />
                <div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{t('customProjects.client')}</div>
                  <div className="font-semibold">{isRTL ? project.clientAr : project.client}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                <Calendar size={20} className="text-primary" />
                <div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{t('customProjects.duration')}</div>
                  <div className="font-semibold">{isRTL ? project.durationAr : project.duration}</div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                {t('customProjects.technologies')}
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

