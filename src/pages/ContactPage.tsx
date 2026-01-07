import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Send, Mail, Phone, MapPin, FileText, Code } from 'lucide-react';

export default function ContactPage() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const [formType, setFormType] = useState<'template' | 'custom' | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    projectType: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '', projectType: '' });
      setFormType(null);
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-6 lg:px-8 bg-garlic-white dark:bg-charcoal-black page-transition">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-12 ${isRTL ? 'text-right' : 'text-left'}`}>
          <h1 className="text-5xl font-bold text-deep-olive-green dark:text-garlic-white mb-4">
            {isRTL ? 'تواصل معنا' : 'Get In Touch'}
          </h1>
          <p className="text-xl text-deep-olive-green/70 dark:text-garlic-white/70">
            {isRTL 
              ? 'دعنا نناقش مشروعك'
              : 'Let\'s discuss your project'
            }
          </p>
        </div>

        {/* Form Type Selection */}
        {!formType && (
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <button
              onClick={() => setFormType('template')}
              className="group bg-white dark:bg-deep-olive-green p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all hover:scale-105"
            >
              <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
                <div className="bg-sage-green/10 p-4 rounded-lg w-fit mb-4">
                  <FileText className="text-sage-green" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-deep-olive-green dark:text-garlic-white mb-3">
                  {isRTL ? 'أريد قالبًا' : 'I Want a Template'}
                </h3>
                <p className="text-deep-olive-green/70 dark:text-garlic-white/70 mb-4">
                  {isRTL 
                    ? 'اختر قالبًا جاهزًا أو اطلب تخصيص قالب موجود'
                    : 'Choose a ready-made template or request customization of an existing template'
                  }
                </p>
                <div className="inline-flex items-center gap-2 text-sage-green font-medium">
                  <span>{isRTL ? 'ابدأ الآن' : 'Get Started'}</span>
                </div>
              </div>
            </button>

            <button
              onClick={() => setFormType('custom')}
              className="group bg-white dark:bg-deep-olive-green p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all hover:scale-105"
            >
              <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
                <div className="bg-muted-orange/10 p-4 rounded-lg w-fit mb-4">
                  <Code className="text-muted-orange" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-deep-olive-green dark:text-garlic-white mb-3">
                  {isRTL ? 'أريد موقعًا مخصصًا' : 'I Want a Custom Website'}
                </h3>
                <p className="text-deep-olive-green/70 dark:text-garlic-white/70 mb-4">
                  {isRTL 
                    ? 'اطلب حلًا مخصصًا بالكامل مصمم خصيصًا لاحتياجاتك'
                    : 'Request a fully custom solution designed specifically for your needs'
                  }
                </p>
                <div className="inline-flex items-center gap-2 text-muted-orange font-medium">
                  <span>{isRTL ? 'ابدأ الآن' : 'Get Started'}</span>
                </div>
              </div>
            </button>
          </div>
        )}

        {/* Contact Form */}
        {formType && (
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="bg-white dark:bg-deep-olive-green p-8 rounded-xl shadow-lg">
              <div className={`mb-6 ${isRTL ? 'text-right' : 'text-left'}`}>
                <h2 className="text-2xl font-bold text-deep-olive-green dark:text-garlic-white mb-2">
                  {formType === 'template' 
                    ? (isRTL ? 'طلب قالب' : 'Template Request')
                    : (isRTL ? 'طلب موقع مخصص' : 'Custom Website Request')
                  }
                </h2>
                <p className="text-deep-olive-green/70 dark:text-garlic-white/70">
                  {formType === 'template'
                    ? (isRTL ? 'املأ النموذج وسنتواصل معك قريبًا' : 'Fill out the form and we\'ll get back to you soon')
                    : (isRTL ? 'أخبرنا عن مشروعك وسنقدم لك عرض سعر' : 'Tell us about your project and we\'ll provide a quote')
                  }
                </p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className={`block text-sm font-medium text-deep-olive-green dark:text-garlic-white mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                    {isRTL ? 'الاسم' : 'Name'}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-warm-beige dark:border-sage-green/30 rounded-lg focus:ring-2 focus:ring-muted-orange focus:border-transparent bg-garlic-white dark:bg-charcoal-black text-deep-olive-green dark:text-garlic-white"
                  />
                </div>
                <div>
                  <label htmlFor="email" className={`block text-sm font-medium text-deep-olive-green dark:text-garlic-white mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                    {isRTL ? 'البريد الإلكتروني' : 'Email'}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-warm-beige dark:border-sage-green/30 rounded-lg focus:ring-2 focus:ring-muted-orange focus:border-transparent bg-garlic-white dark:bg-charcoal-black text-deep-olive-green dark:text-garlic-white"
                  />
                </div>
                {formType === 'template' && (
                  <div>
                    <label htmlFor="projectType" className={`block text-sm font-medium text-deep-olive-green dark:text-garlic-white mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                      {isRTL ? 'نوع المشروع' : 'Project Type'}
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-warm-beige dark:border-sage-green/30 rounded-lg focus:ring-2 focus:ring-muted-orange focus:border-transparent bg-garlic-white dark:bg-charcoal-black text-deep-olive-green dark:text-garlic-white"
                    >
                      <option value="">{isRTL ? 'اختر نوع المشروع' : 'Select project type'}</option>
                      <option value="business">{isRTL ? 'أعمال' : 'Business'}</option>
                      <option value="ecommerce">{isRTL ? 'تجارة إلكترونية' : 'E-commerce'}</option>
                      <option value="portfolio">{isRTL ? 'محفظة أعمال' : 'Portfolio'}</option>
                      <option value="customization">{isRTL ? 'تخصيص قالب موجود' : 'Customize existing template'}</option>
                    </select>
                  </div>
                )}
                <div>
                  <label htmlFor="message" className={`block text-sm font-medium text-deep-olive-green dark:text-garlic-white mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                    {isRTL ? 'الرسالة' : 'Message'}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-warm-beige dark:border-sage-green/30 rounded-lg focus:ring-2 focus:ring-muted-orange focus:border-transparent bg-garlic-white dark:bg-charcoal-black text-deep-olive-green dark:text-garlic-white resize-none"
                    placeholder={formType === 'template' 
                      ? (isRTL ? 'أخبرنا عن القالب الذي تريده...' : 'Tell us about the template you need...')
                      : (isRTL ? 'أخبرنا عن مشروعك المخصص...' : 'Tell us about your custom project...')
                    }
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="flex-1 bg-muted-orange text-garlic-white py-3 rounded-lg hover:bg-muted-orange/90 transition-colors font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === 'sending' ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>{isRTL ? 'جاري الإرسال...' : 'Sending...'}</span>
                      </>
                    ) : status === 'success' ? (
                      <span>{isRTL ? 'تم الإرسال بنجاح!' : 'Sent Successfully!'}</span>
                    ) : (
                      <>
                        <Send size={20} />
                        <span>{isRTL ? 'إرسال' : 'Send'}</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFormType(null);
                      setFormData({ name: '', email: '', message: '', projectType: '' });
                    }}
                    className="px-6 bg-warm-beige dark:bg-sage-green/20 text-deep-olive-green dark:text-garlic-white py-3 rounded-lg hover:bg-sage-green/30 transition-colors font-medium"
                  >
                    {isRTL ? 'رجوع' : 'Back'}
                  </button>
                </div>
                {status === 'error' && (
                  <p className="text-red-500 text-sm">{isRTL ? 'فشل الإرسال. يرجى المحاولة مرة أخرى.' : 'Failed to send. Please try again.'}</p>
                )}
              </form>
            </div>

            {/* Contact Info */}
            <div className={`space-y-6 ${isRTL ? 'text-right' : 'text-left'}`}>
              <div className="bg-white dark:bg-deep-olive-green p-6 rounded-xl shadow-lg">
                <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-muted-orange/10 p-3 rounded-lg">
                    <Mail className="text-muted-orange" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-deep-olive-green dark:text-garlic-white mb-1">
                      {isRTL ? 'البريد الإلكتروني' : 'Email'}
                    </h3>
                    <p className="text-deep-olive-green/70 dark:text-garlic-white/70">info@garlic.com</p>
                  </div>
                </div>
              </div>
              <div className="bg-white dark:bg-deep-olive-green p-6 rounded-xl shadow-lg">
                <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-sage-green/10 p-3 rounded-lg">
                    <Phone className="text-sage-green" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-deep-olive-green dark:text-garlic-white mb-1">
                      {isRTL ? 'الهاتف' : 'Phone'}
                    </h3>
                    <p className="text-deep-olive-green/70 dark:text-garlic-white/70">+1 (555) 123-4567</p>
                  </div>
                </div>
              </div>
              <div className="bg-white dark:bg-deep-olive-green p-6 rounded-xl shadow-lg">
                <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-muted-orange/10 p-3 rounded-lg">
                    <MapPin className="text-muted-orange" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-deep-olive-green dark:text-garlic-white mb-1">
                      {isRTL ? 'العنوان' : 'Address'}
                    </h3>
                    <p className="text-deep-olive-green/70 dark:text-garlic-white/70">
                      {isRTL 
                        ? '123 شارع رقمي، مدينة التقنية، TC 12345'
                        : '123 Digital Street, Tech City, TC 12345'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
