import { Zap, Clock, PieChart, ShoppingCart, Briefcase, LayoutTemplate } from 'lucide-react';

const templates = [
  {
    icon: Briefcase,
    name: 'Professional Services',
    description: 'Perfect for consultants, agencies, and B2B services. Built-in booking, testimonials, and lead capture.',
    price: '$499',
    features: ['Contact forms', 'Team page', 'Service showcase', 'Blog ready'],
    colors: '#C76A2A'
  },
  {
    icon: ShoppingCart,
    name: 'E-Commerce Store',
    description: 'Full-featured shop template with product showcase, cart, and checkout integration.',
    price: '$699',
    features: ['Product catalog', 'Shopping cart', 'Payment ready', 'Analytics'],
    colors: '#7A8F7A'
  },
  {
    icon: PieChart,
    name: 'SaaS / App Landing',
    description: 'Conversion-optimized for software products. Features, pricing, and sign-up flow.',
    price: '$599',
    features: ['Pricing table', 'Feature breakdown', 'CTA optimization', 'Mobile optimized'],
    colors: '#C76A2A'
  },
  {
    icon: LayoutTemplate,
    name: 'Portfolio / Creative',
    description: 'Showcase your work beautifully. Photo galleries, project filters, and contact.',
    price: '$399',
    features: ['Project gallery', 'Image optimization', 'About section', 'Contact form'],
    colors: '#7A8F7A'
  },
  {
    icon: Zap,
    name: 'Startup Accelerator',
    description: 'Minimalist but powerful. Launch in 48 hours with this battle-tested template.',
    price: '$449',
    features: ['Super fast', 'Mobile first', 'SEO ready', 'Analytics built-in'],
    colors: '#C76A2A'
  },
  {
    icon: Clock,
    name: 'Local Business',
    description: 'For restaurants, salons, gyms, and service providers. Hours, location, reviews.',
    price: '$349',
    features: ['Hours & location', 'Appointment booking', 'Review integration', 'Map embed'],
    colors: '#7A8F7A'
  },
];

export default function Templates() {
  return (
    <section id="templates" className="py-24 px-6 lg:px-8 bg-[#F5F4EF]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#1E1E1E] mb-6">
            Professional Templates, Ready to Launch
          </h2>
          <p className="text-lg text-[#2F3A2E]/80 leading-relaxed">
            Get online in days, not months. Choose a template, customize it, and you're live. All fully hosted and optimized for conversions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {templates.map((template, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden border-2 border-[#E6E1D6] hover:border-[#C76A2A] transition-all hover:shadow-lg group"
            >
              <div className="h-12 bg-gradient-to-r from-[#E6E1D6] to-[#F5F4EF]">
                <div className="h-full flex items-center px-6">
                  <div className="w-8 h-8 rounded-lg bg-[#C76A2A] flex items-center justify-center group-hover:bg-[#7A8F7A] transition-colors">
                    <template.icon size={16} className="text-[#F5F4EF]" />
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-[#1E1E1E] mb-2">
                    {template.name}
                  </h3>
                  <p className="text-sm text-[#2F3A2E]/80">
                    {template.description}
                  </p>
                </div>

                <div className="border-t border-[#E6E1D6] pt-4">
                  <ul className="space-y-2">
                    {template.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-sm text-[#2F3A2E]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C76A2A]"></span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#E6E1D6] pt-4 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl font-bold text-[#1E1E1E]">{template.price}</span>
                    <span className="text-sm text-[#2F3A2E]/60">one-time</span>
                  </div>

                  <button className="w-full bg-[#C76A2A] text-[#F5F4EF] py-2.5 rounded-lg hover:bg-[#2F3A2E] transition-colors font-medium text-sm">
                    View Template
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#2F3A2E] rounded-xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-[#F5F4EF] mb-6">
                Want to customize this template?
              </h3>
              <p className="text-[#E6E1D6] mb-6 leading-relaxed">
                All templates are fully customizable. Add your colors, change copy, add features. Our team can customize anything for you.
              </p>
              <button className="bg-[#C76A2A] text-[#F5F4EF] px-6 py-3 rounded-lg hover:bg-[#7A8F7A] transition-colors font-medium">
                Request Customization
              </button>
            </div>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <Zap size={24} className="text-[#C76A2A] flex-shrink-0" />
                <div>
                  <div className="font-bold text-[#F5F4EF]">Same-day setup</div>
                  <div className="text-[#E6E1D6]/80 text-sm">Get your template live and running within hours</div>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Clock size={24} className="text-[#C76A2A] flex-shrink-0" />
                <div>
                  <div className="font-bold text-[#F5F4EF]">No coding needed</div>
                  <div className="text-[#E6E1D6]/80 text-sm">Update your content from an easy admin panel</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
