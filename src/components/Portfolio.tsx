import { ArrowRight } from 'lucide-react';

const projects = [
  {
    title: 'TechFlow SaaS',
    type: 'custom',
    category: 'Startup',
    result: '3.2x increase in signups',
    description: 'Custom built platform for B2B startup. Fully designed, developed, and optimized to convert visitors into paying customers.',
    image: 'https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'GreenLeaf Organics',
    type: 'template',
    category: 'E-Commerce',
    result: '$890K in first year sales',
    description: 'Launched using our E-Commerce template, customized for their brand. Live in 5 days, generating revenue immediately.',
    image: 'https://images.pexels.com/photos/1996333/pexels-photo-1996333.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'UrbanSpace Realty',
    type: 'custom',
    category: 'Real Estate Tech',
    result: '250 qualified leads/month',
    description: 'Custom built lead generation system with CRM integration. Captures, qualifies, and nurtures leads automatically.',
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'FitLife Studio',
    type: 'template',
    category: 'Fitness',
    result: 'Doubled class bookings',
    description: 'Used our Local Business template with class scheduling. Customized for their brand, fully operational in 3 days.',
    image: 'https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Artisan Collective',
    type: 'custom',
    category: 'B2B Services',
    result: '8 enterprise clients in 6 months',
    description: 'Bespoke portfolio and case study showcase. Elevated brand positioning led to bigger, better client deals.',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'CloudSync Solutions',
    type: 'custom',
    category: 'SaaS',
    result: '40% improvement in conversion',
    description: 'Redesigned from scratch with conversion optimization in every detail. A/B tested, iterative approach.',
    image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-6 lg:px-8 bg-[#F5F4EF]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#1E1E1E] mb-6">
            Real Results. Real Businesses.
          </h2>
          <p className="text-lg text-[#2F3A2E]/80 leading-relaxed">
            See how we've helped startups and small businesses transform their online presence into revenue-generating machines.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-[#E6E1D6] rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E1E] to-transparent opacity-60"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-[#C76A2A] text-[#F5F4EF] px-3 py-2 rounded-lg font-semibold text-sm">
                    {project.result}
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs font-medium text-[#7A8F7A] uppercase tracking-wide">
                    {project.category}
                  </div>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                    project.type === 'custom'
                      ? 'bg-[#C76A2A] text-[#F5F4EF]'
                      : 'bg-[#7A8F7A] text-[#F5F4EF]'
                  }`}>
                    {project.type === 'custom' ? 'Custom' : 'Template'}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#1E1E1E] mb-3">
                  {project.title}
                </h3>
                <p className="text-[#2F3A2E]/80 leading-relaxed text-sm">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="#contact"
            className="inline-flex items-center space-x-2 bg-[#C76A2A] text-[#F5F4EF] px-8 py-4 rounded-lg hover:bg-[#2F3A2E] transition-all hover:scale-105 font-medium text-lg"
          >
            <span>Let's Create Your Success Story</span>
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
