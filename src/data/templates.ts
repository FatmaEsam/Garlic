export interface Template {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  category: 'Business' | 'E-commerce' | 'Personal/Portfolio';
  categoryAr: 'أعمال' | 'تجارة إلكترونية' | 'شخصي/محفظة أعمال';
  language: 'Arabic' | 'English' | 'Both';
  languageAr: 'عربي' | 'إنجليزي' | 'كلاهما';
  price: number;
  image: string;
  features: string[];
  featuresAr: string[];
  previewUrl?: string;
  tags: string[];
  isTemplateBased?: boolean; // For Work page
}

export const templates: Template[] = [
  // Business Websites
  {
    id: '1',
    title: 'Corporate Business Website',
    titleAr: 'موقع شركة احترافي',
    description: 'Modern corporate website with services, team, and company information. Perfect for established businesses.',
    descriptionAr: 'موقع شركة حديث مع الخدمات والفريق ومعلومات الشركة. مثالي للشركات الراسخة.',
    category: 'Business',
    categoryAr: 'أعمال',
    language: 'Both',
    languageAr: 'كلاهما',
    price: 249,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
    features: ['Services Page', 'Team Section', 'About Us', 'Contact Form', 'Blog', 'Multi-language'],
    featuresAr: ['صفحة الخدمات', 'قسم الفريق', 'من نحن', 'نموذج الاتصال', 'المدونة', 'متعدد اللغات'],
    tags: ['corporate', 'business', 'company'],
    isTemplateBased: true,
  },
  {
    id: '2',
    title: 'Business Website (Arabic)',
    titleAr: 'موقع أعمال عربي',
    description: 'Professional Arabic business website with RTL support and Arabic typography.',
    descriptionAr: 'موقع أعمال عربي احترافي مع دعم RTL والطباعة العربية.',
    category: 'Business',
    categoryAr: 'أعمال',
    language: 'Arabic',
    languageAr: 'عربي',
    price: 199,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
    features: ['RTL Support', 'Arabic Typography', 'Services', 'Contact', 'About'],
    featuresAr: ['دعم RTL', 'طباعة عربية', 'الخدمات', 'اتصل بنا', 'من نحن'],
    tags: ['business', 'arabic', 'rtl'],
    isTemplateBased: true,
  },
  // E-commerce
  {
    id: '3',
    title: 'E-Commerce Store',
    titleAr: 'متجر إلكتروني',
    description: 'A fully-featured e-commerce platform with shopping cart, payment integration, and admin dashboard.',
    descriptionAr: 'منصة تجارة إلكترونية كاملة الميزات مع سلة التسوق وتكامل الدفع ولوحة تحكم الإدارة.',
    category: 'E-commerce',
    categoryAr: 'تجارة إلكترونية',
    language: 'Both',
    languageAr: 'كلاهما',
    price: 299,
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800',
    features: ['Shopping Cart', 'Payment Gateway', 'Admin Dashboard', 'Product Management', 'Order Tracking'],
    featuresAr: ['سلة التسوق', 'بوابة الدفع', 'لوحة تحكم الإدارة', 'إدارة المنتجات', 'تتبع الطلبات'],
    tags: ['ecommerce', 'shop', 'retail'],
    isTemplateBased: true,
  },
  {
    id: '4',
    title: 'Arabic E-Commerce Store',
    titleAr: 'متجر إلكتروني عربي',
    description: 'E-commerce platform optimized for Arabic markets with local payment methods.',
    descriptionAr: 'منصة تجارة إلكترونية محسّنة للأسواق العربية مع طرق الدفع المحلية.',
    category: 'E-commerce',
    categoryAr: 'تجارة إلكترونية',
    language: 'Arabic',
    languageAr: 'عربي',
    price: 279,
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800',
    features: ['RTL Support', 'Arabic Payments', 'Product Catalog', 'Order Management', 'Arabic Admin'],
    featuresAr: ['دعم RTL', 'مدفوعات عربية', 'كتالوج المنتجات', 'إدارة الطلبات', 'لوحة تحكم عربية'],
    tags: ['ecommerce', 'arabic', 'rtl'],
    isTemplateBased: true,
  },
  // Personal/Portfolio
  {
    id: '5',
    title: 'Portfolio Website',
    titleAr: 'موقع محفظة أعمال',
    description: 'Professional portfolio website perfect for designers, photographers, and creatives.',
    descriptionAr: 'موقع محفظة أعمال احترافي مثالي للمصممين والمصورين والمبدعين.',
    category: 'Personal/Portfolio',
    categoryAr: 'شخصي/محفظة أعمال',
    language: 'English',
    languageAr: 'إنجليزي',
    price: 149,
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800',
    features: ['Project Gallery', 'About Section', 'Contact Form', 'Social Links', 'Responsive Design'],
    featuresAr: ['معرض المشاريع', 'قسم من نحن', 'نموذج الاتصال', 'روابط التواصل', 'تصميم متجاوب'],
    tags: ['portfolio', 'creative', 'design'],
    isTemplateBased: true,
  },
  {
    id: '6',
    title: 'Arabic Portfolio',
    titleAr: 'محفظة أعمال عربية',
    description: 'Beautiful Arabic portfolio website with RTL layout and Arabic typography.',
    descriptionAr: 'موقع محفظة أعمال عربي جميل مع تخطيط RTL والطباعة العربية.',
    category: 'Personal/Portfolio',
    categoryAr: 'شخصي/محفظة أعمال',
    language: 'Arabic',
    languageAr: 'عربي',
    price: 149,
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800',
    features: ['RTL Layout', 'Arabic Typography', 'Project Gallery', 'Contact', 'Social Media'],
    featuresAr: ['تخطيط RTL', 'طباعة عربية', 'معرض المشاريع', 'اتصل بنا', 'وسائل التواصل'],
    tags: ['portfolio', 'arabic', 'rtl'],
    isTemplateBased: true,
  },
];
