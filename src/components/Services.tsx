import { Users, TrendingUp, Shield, Lightbulb, Zap, Headphones } from 'lucide-react';

const services = [
  {
    icon: Lightbulb,
    title: 'Brand & Web Design',
    description: 'A website that looks amazing AND reflects who you are. We design for first impressions that convert.',
    benefit: 'Build instant credibility with investors and customers'
  },
  {
    icon: TrendingUp,
    title: 'Lead Generation Websites',
    description: 'Every page is built to convert visitors into prospects. Strategic CTAs, forms, and messaging that works.',
    benefit: 'Turn traffic into qualified leads automatically'
  },
  {
    icon: Users,
    title: 'User Experience Design',
    description: 'Visitors shouldn\'t have to hunt for what they need. We remove friction from the customer journey.',
    benefit: 'Higher conversion rates, lower bounce rates'
  },
  {
    icon: Zap,
    title: 'Fast, Scalable Websites',
    description: 'Built on modern tech that grows with your business. No more slow sites losing customers at the door.',
    benefit: 'Better SEO rankings and user satisfaction'
  },
  {
    icon: Shield,
    title: 'Reliable & Secure',
    description: 'Your website is your business. We ensure it\'s protected, backed up, and always available.',
    benefit: 'Peace of mind and customer trust'
  },
  {
    icon: Headphones,
    title: 'Done-For-You Support',
    description: 'Launch day isn\'t the finish line. We handle updates, improvements, and technical issues.',
    benefit: 'Focus on growing your business, not managing tech'
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 lg:px-8 bg-[#F5F4EF]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#1E1E1E] mb-6">
            Solutions Built for Your Growth
          </h2>
          <p className="text-lg text-[#2F3A2E]/80 leading-relaxed">
            We handle the technical details so you can focus on running your business. Here's what we deliver:
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-[#E6E1D6]/50 rounded-xl p-8 hover:bg-[#2F3A2E] transition-all duration-300 hover:shadow-xl border border-[#E6E1D6]"
            >
              <div className="w-14 h-14 bg-[#C76A2A] rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#7A8F7A] transition-colors">
                <service.icon size={28} className="text-[#F5F4EF]" />
              </div>
              <h3 className="text-xl font-bold text-[#1E1E1E] mb-2 group-hover:text-[#F5F4EF] transition-colors">
                {service.title}
              </h3>
              <div className="mb-4 p-3 bg-[#C76A2A]/10 rounded-lg">
                <p className="text-sm font-semibold text-[#C76A2A]">
                  → {service.benefit}
                </p>
              </div>
              <p className="text-[#2F3A2E]/80 leading-relaxed group-hover:text-[#E6E1D6] transition-colors text-sm">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
