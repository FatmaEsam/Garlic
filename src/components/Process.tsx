import { Users, Clock, Target, BarChart3 } from 'lucide-react';

const reasons = [
  {
    icon: Users,
    title: 'Team of Specialists',
    description: 'You get designers, developers, and strategists—not a solo freelancer juggling everything. Every role has someone dedicated to excellence.',
  },
  {
    icon: Target,
    title: 'Conversion-First Mindset',
    description: 'We don\'t just build pretty websites. Every design decision, every copy line, every CTA is tested and optimized to convert.',
  },
  {
    icon: Clock,
    title: 'Fast Turnaround',
    description: 'Most projects launch in 3-4 weeks. No endless delays. We know your time is money.',
  },
  {
    icon: BarChart3,
    title: 'Results-Driven Approach',
    description: 'You get regular performance reports, analytics insights, and recommendations to keep improving your results.',
  },
];

const trustPoints = [
  'Full website ownership—no vendor lock-in',
  'Transparent pricing, no surprises',
  'Direct communication with your project team',
  'Ongoing support included for the first year',
];

export default function Process() {
  return (
    <section id="why-us" className="py-24 px-6 lg:px-8 bg-gradient-to-br from-[#E6E1D6] to-[#F5F4EF]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#1E1E1E] mb-6">
            Why Startups Choose Garlic
          </h2>
          <p className="text-lg text-[#2F3A2E]/80 leading-relaxed">
            You've got enough on your plate. We handle web design so you can focus on your business.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-[#F5F4EF] rounded-xl p-8 border-2 border-[#E6E1D6] hover:border-[#C76A2A] transition-all"
            >
              <div className="w-14 h-14 bg-[#C76A2A] rounded-lg flex items-center justify-center mb-6">
                <reason.icon size={28} className="text-[#F5F4EF]" />
              </div>
              <h3 className="text-xl font-bold text-[#1E1E1E] mb-3">
                {reason.title}
              </h3>
              <p className="text-[#2F3A2E]/80 leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-[#2F3A2E] rounded-xl p-12">
          <h3 className="text-2xl font-bold text-[#F5F4EF] mb-8 text-center">
            Built on Trust
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {trustPoints.map((point, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="w-6 h-6 bg-[#C76A2A] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-[#F5F4EF] text-sm font-bold">✓</span>
                </div>
                <p className="text-[#E6E1D6]">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
