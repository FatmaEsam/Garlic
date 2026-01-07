export interface Project {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  client: string;
  clientAr: string;
  industry: string;
  industryAr: string;
  duration: string;
  durationAr: string;
  technologies: string[];
  image: string;
  images: string[];
  caseStudy: string;
  caseStudyAr: string;
  results: string[];
  resultsAr: string[];
  isTemplateBased: boolean; // true for template-based, false for fully custom
  goal?: string;
  goalAr?: string;
  solution?: string;
  solutionAr?: string;
}

export const projects: Project[] = [
  // Template-based Projects
  {
    id: '1',
    title: 'Restaurant Chain Website',
    titleAr: 'موقع سلسلة مطاعم',
    description: 'Multi-location restaurant website built from template with customizations.',
    descriptionAr: 'موقع مطاعم متعدد المواقع مبني من قالب مع تخصيصات.',
    client: 'Food Chain Co.',
    clientAr: 'شركة سلسلة الطعام',
    industry: 'Food & Beverage',
    industryAr: 'طعام ومشروبات',
    duration: '2 weeks',
    durationAr: 'أسبوعان',
    technologies: ['React', 'Tailwind CSS', 'Stripe'],
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
    images: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800',
    ],
    caseStudy: 'Built a multi-location restaurant website using our restaurant template, customized with their branding, menu, and online ordering system.',
    caseStudyAr: 'تم بناء موقع مطاعم متعدد المواقع باستخدام قالب المطعم الخاص بنا، مع تخصيصه بعلامتهم التجارية وقائمة الطعام ونظام الطلب عبر الإنترنت.',
    results: ['Launched in 2 weeks', '50% increase in online orders', 'Multi-location support'],
    resultsAr: ['تم الإطلاق في أسبوعين', 'زيادة 50% في الطلبات عبر الإنترنت', 'دعم متعدد المواقع'],
    isTemplateBased: true,
    goal: 'Quick launch for multiple restaurant locations',
    goalAr: 'إطلاق سريع لمواقع مطاعم متعددة',
    solution: 'Template-based solution with custom branding and ordering system',
    solutionAr: 'حل قائم على القالب مع علامة تجارية مخصصة ونظام طلب',
  },
  {
    id: '2',
    title: 'Fitness Studio Website',
    titleAr: 'موقع استوديو لياقة بدنية',
    description: 'Fitness studio website from template with class booking system.',
    descriptionAr: 'موقع استوديو لياقة بدنية من قالب مع نظام حجز الفصول.',
    client: 'FitLife Studio',
    clientAr: 'استوديو FitLife',
    industry: 'Fitness',
    industryAr: 'لياقة بدنية',
    duration: '3 weeks',
    durationAr: '3 أسابيع',
    technologies: ['Next.js', 'TypeScript', 'Calendly Integration'],
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800',
    images: [
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800',
      'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800',
    ],
    caseStudy: 'Customized our fitness template with their branding, integrated class booking system, and trainer profiles.',
    caseStudyAr: 'تم تخصيص قالب اللياقة البدنية الخاص بنا بعلامتهم التجارية، مع دمج نظام حجز الفصول وملفات المدربين.',
    results: ['Launched in 3 weeks', '200+ class bookings/month', 'Member portal integration'],
    resultsAr: ['تم الإطلاق في 3 أسابيع', 'أكثر من 200 حجز فصل/شهر', 'تكامل بوابة الأعضاء'],
    isTemplateBased: true,
    goal: 'Professional website with class booking',
    goalAr: 'موقع احترافي مع حجز الفصول',
    solution: 'Template customization with booking integration',
    solutionAr: 'تخصيص القالب مع تكامل الحجز',
  },
  // Fully Custom Projects
  {
    id: '3',
    title: 'Luxury Fashion E-Commerce Platform',
    titleAr: 'منصة أزياء فاخرة للتجارة الإلكترونية',
    description: 'A high-end fashion e-commerce platform with advanced filtering, AR try-on, and personalized recommendations.',
    descriptionAr: 'منصة أزياء فاخرة للتجارة الإلكترونية مع تصفية متقدمة وتجربة افتراضية وتوصيات مخصصة.',
    client: 'Fashion Forward Inc.',
    clientAr: 'شركة Fashion Forward',
    industry: 'Fashion & Retail',
    industryAr: 'الأزياء والتجزئة',
    duration: '8 weeks',
    durationAr: '8 أسابيع',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'AWS'],
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800',
    images: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800',
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800',
      'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800',
    ],
    caseStudy: 'Developed a comprehensive e-commerce solution for a luxury fashion brand, featuring advanced product filtering, AR virtual try-on technology, and AI-powered personalized recommendations. The platform handles high traffic volumes and provides seamless shopping experience.',
    caseStudyAr: 'تم تطوير حل تجارة إلكترونية شامل لعلامة أزياء فاخرة، مع تصفية منتجات متقدمة وتقنية تجربة افتراضية بالواقع المعزز وتوصيات مخصصة مدعومة بالذكاء الاصطناعي. تتعامل المنصة مع أحجام حركة مرور عالية وتوفر تجربة تسوق سلسة.',
    results: ['300% increase in online sales', '45% reduction in cart abandonment', '4.8/5 customer satisfaction'],
    resultsAr: ['زيادة 300% في المبيعات عبر الإنترنت', 'انخفاض 45% في التخلي عن السلة', 'رضا العملاء 4.8/5'],
    isTemplateBased: false,
    goal: 'Create unique luxury shopping experience with AR technology',
    goalAr: 'إنشاء تجربة تسوق فاخرة فريدة مع تقنية AR',
    solution: 'Fully custom platform with AR try-on, AI recommendations, and advanced filtering',
    solutionAr: 'منصة مخصصة بالكامل مع تجربة AR، توصيات AI، وتصفية متقدمة',
  },
  {
    id: '4',
    title: 'Healthcare Management System',
    titleAr: 'نظام إدارة الرعاية الصحية',
    description: 'A comprehensive healthcare management system with patient records, appointment scheduling, and telemedicine capabilities.',
    descriptionAr: 'نظام شامل لإدارة الرعاية الصحية مع سجلات المرضى وجدولة المواعيد وإمكانيات الطب عن بُعد.',
    client: 'MedCare Hospital',
    clientAr: 'مستشفى MedCare',
    industry: 'Healthcare',
    industryAr: 'الرعاية الصحية',
    duration: '12 weeks',
    durationAr: '12 أسبوع',
    technologies: ['Vue.js', 'Python', 'Django', 'PostgreSQL', 'Docker'],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800',
    images: [
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800',
      'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800',
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800',
    ],
    caseStudy: 'Built a secure, HIPAA-compliant healthcare management system that streamlines patient care, appointment scheduling, and medical records management. Includes telemedicine features for remote consultations.',
    caseStudyAr: 'تم بناء نظام إدارة رعاية صحية آمن ومتوافق مع HIPAA يبسط رعاية المرضى وجدولة المواعيد وإدارة السجلات الطبية. يتضمن ميزات الطب عن بُعد للاستشارات عن بُعد.',
    results: ['60% reduction in appointment wait times', '100% HIPAA compliance', 'Improved patient satisfaction'],
    resultsAr: ['انخفاض 60% في أوقات انتظار المواعيد', 'امتثال 100% لـ HIPAA', 'تحسين رضا المرضى'],
    isTemplateBased: false,
    goal: 'HIPAA-compliant system for patient management and telemedicine',
    goalAr: 'نظام متوافق مع HIPAA لإدارة المرضى والطب عن بُعد',
    solution: 'Custom-built healthcare platform with security and compliance features',
    solutionAr: 'منصة رعاية صحية مبنية خصيصًا مع ميزات الأمان والامتثال',
  },
];
