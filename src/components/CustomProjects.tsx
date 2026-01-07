import { Lightbulb, Palette, Code2, CheckCircle, ArrowRight } from 'lucide-react';

const customProcess = [
  {
    icon: Lightbulb,
    step: 'Discover',
    description: 'We understand your business, goals, competitors, and ideal customer. This foundation shapes everything.',
  },
  {
    icon: Palette,
    step: 'Design',
    description: 'Our designers create wireframes, prototypes, and final designs. You approve every iteration.',
  },
  {
    icon: Code2,
    step: 'Build',
    description: 'Development happens in sprints with regular updates. You can see progress every week.',
  },
  {
    icon: CheckCircle,
    step: 'Launch & Grow',
    description: 'We deploy, monitor performance, and optimize for results. Ongoing support is included.',
  },
];

const idealFor = [
  {
    title: 'Ambitious Startups',
    description: 'Need a website that\'s as unique as your idea. Want to stand out from day one.',
  },
  {
    title: 'Growing Businesses',
    description: 'Outgrown templates. Ready for a custom solution that scales with your success.',
  },
  {
    title: 'Complex Projects',
    description: 'Require custom integrations, unique workflows, or special features no template can handle.',
  },
  {
    title: 'Premium Brands',
    description: 'Every detail matters. You need a website that feels like an extension of your brand.',
  },
];

export default function CustomProjects() {
  return (
    <section id="custom" className="py-24 px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#1E1E1E] mb-6">
            Fully Custom, Built Just for You
          </h2>
          <p className="text-lg text-[#2F3A2E]/80 leading-relaxed">
            When templates won't cut it, we build custom. Fast, transparent, and designed to convert from day one.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {customProcess.map((item, index) => (
            <div key={index} className="relative">
              <div className="bg-[#F5F4EF] rounded-xl p-8 border-2 border-[#E6E1D6] h-full">
                <div className="w-12 h-12 bg-[#C76A2A] rounded-lg flex items-center justify-center mb-4">
                  <item.icon size={24} className="text-[#F5F4EF]" />
                </div>
                <h3 className="text-xl font-bold text-[#1E1E1E] mb-3">
                  {item.step}
                </h3>
                <p className="text-[#2F3A2E]/80 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
              {index < customProcess.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-10">
                  <ArrowRight size={24} className="text-[#C76A2A]" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-[#2F3A2E] to-[#1E1E1E] rounded-xl p-12 mb-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-[#F5F4EF] mb-6">
                A Team, Not a Freelancer
              </h3>
              <p className="text-[#E6E1D6] mb-6 leading-relaxed">
                You get a dedicated team: strategists, designers, and developers. Regular check-ins. Weekly updates. Transparent communication.
              </p>
              <p className="text-[#E6E1D6]/80 text-sm mb-8">
                Your success is our success. We don't disappear after launch. We optimize, improve, and grow with you.
              </p>
              <button className="bg-[#C76A2A] text-[#F5F4EF] px-8 py-3 rounded-lg hover:bg-[#7A8F7A] transition-colors font-medium flex items-center space-x-2">
                <span>Book a Discovery Call</span>
                <ArrowRight size={20} />
              </button>
            </div>
            <div className="bg-[#F5F4EF]/5 rounded-xl p-8 border border-[#7A8F7A]/20">
              <h4 className="text-xl font-bold text-[#F5F4EF] mb-6">Timeline</h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 rounded-full bg-[#C76A2A] flex items-center justify-center flex-shrink-0 text-[#F5F4EF] text-sm font-bold">1</div>
                  <div>
                    <div className="font-bold text-[#F5F4EF]">Week 1: Discover</div>
                    <div className="text-[#E6E1D6]/80 text-sm">Understand your vision</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 rounded-full bg-[#C76A2A] flex items-center justify-center flex-shrink-0 text-[#F5F4EF] text-sm font-bold">2</div>
                  <div>
                    <div className="font-bold text-[#F5F4EF]">Week 2-3: Design & Build</div>
                    <div className="text-[#E6E1D6]/80 text-sm">Rapid development with feedback</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 rounded-full bg-[#C76A2A] flex items-center justify-center flex-shrink-0 text-[#F5F4EF] text-sm font-bold">3</div>
                  <div>
                    <div className="font-bold text-[#F5F4EF]">Week 4: Launch</div>
                    <div className="text-[#E6E1D6]/80 text-sm">Live and optimized for results</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-3xl font-bold text-[#1E1E1E] mb-8 text-center">
            Who This Is For
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {idealFor.map((item, index) => (
              <div key={index} className="bg-[#F5F4EF] rounded-xl p-6 border-2 border-[#E6E1D6]">
                <h4 className="text-lg font-bold text-[#1E1E1E] mb-2">
                  {item.title}
                </h4>
                <p className="text-[#2F3A2E]/80 text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
