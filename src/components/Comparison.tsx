import { Check } from 'lucide-react';

const comparisonData = [
  {
    feature: 'Launch Speed',
    templates: 'Days',
    custom: '3-4 weeks',
  },
  {
    feature: 'Customization Level',
    templates: 'Limited, predefined options',
    custom: 'Unlimited, fully bespoke',
  },
  {
    feature: 'Design',
    templates: 'Professional template',
    custom: 'Unique, custom design',
  },
  {
    feature: 'Complexity',
    templates: 'Standard features',
    custom: 'Complex integrations & workflows',
  },
  {
    feature: 'Price',
    templates: '$349 - $699',
    custom: 'Starts at $3,500',
  },
  {
    feature: 'Dedicated Team',
    templates: 'Self-service',
    custom: 'Full team support',
  },
  {
    feature: 'Updates & Changes',
    templates: 'Self-service dashboard',
    custom: 'Request updates via team',
  },
  {
    feature: 'Hosting & Support',
    templates: 'Included (1 year)',
    custom: 'Included (1 year)',
  },
];

export default function Comparison() {
  return (
    <section className="py-24 px-6 lg:px-8 bg-[#F5F4EF]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#1E1E1E] mb-6">
            Templates vs Custom Projects
          </h2>
          <p className="text-lg text-[#2F3A2E]/80 leading-relaxed">
            Both paths lead to a website that converts. Choose what fits your timeline, budget, and vision.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-[#C76A2A]">
                <th className="text-left py-6 px-6 font-bold text-[#1E1E1E]">Feature</th>
                <th className="text-center py-6 px-6 font-bold text-[#1E1E1E] bg-[#7A8F7A]/10">
                  <div className="text-base mb-1">Templates</div>
                  <div className="text-xs text-[#2F3A2E]/60 font-normal">Fast & Affordable</div>
                </th>
                <th className="text-center py-6 px-6 font-bold text-[#1E1E1E] bg-[#C76A2A]/10">
                  <div className="text-base mb-1">Custom Projects</div>
                  <div className="text-xs text-[#2F3A2E]/60 font-normal">Bespoke & Powerful</div>
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((row, index) => (
                <tr
                  key={index}
                  className={`border-b border-[#E6E1D6] ${
                    index % 2 === 0 ? 'bg-white' : 'bg-[#F5F4EF]'
                  }`}
                >
                  <td className="py-5 px-6 font-medium text-[#1E1E1E]">
                    {row.feature}
                  </td>
                  <td className="py-5 px-6 text-center text-[#2F3A2E]/80 bg-opacity-50">
                    <div className="flex items-center justify-center space-x-2">
                      <Check size={16} className="text-[#7A8F7A]" />
                      <span>{row.templates}</span>
                    </div>
                  </td>
                  <td className="py-5 px-6 text-center text-[#2F3A2E]/80 bg-opacity-50">
                    <div className="flex items-center justify-center space-x-2">
                      <Check size={16} className="text-[#C76A2A]" />
                      <span>{row.custom}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-16">
          <div className="bg-white rounded-xl p-8 border-2 border-[#7A8F7A]/30 hover:border-[#7A8F7A] transition-colors">
            <h3 className="text-2xl font-bold text-[#1E1E1E] mb-4">
              Choose Templates If...
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Check size={20} className="text-[#7A8F7A] flex-shrink-0 mt-0.5" />
                <span className="text-[#2F3A2E]">You need to launch ASAP</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check size={20} className="text-[#7A8F7A] flex-shrink-0 mt-0.5" />
                <span className="text-[#2F3A2E]">Budget is tight ($349-699)</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check size={20} className="text-[#7A8F7A] flex-shrink-0 mt-0.5" />
                <span className="text-[#2F3A2E]">Your business is straightforward</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check size={20} className="text-[#7A8F7A] flex-shrink-0 mt-0.5" />
                <span className="text-[#2F3A2E]">You want to test first, build later</span>
              </li>
            </ul>
            <button className="w-full mt-6 bg-[#7A8F7A] text-[#F5F4EF] py-3 rounded-lg hover:bg-[#2F3A2E] transition-colors font-medium">
              Browse Templates
            </button>
          </div>

          <div className="bg-white rounded-xl p-8 border-2 border-[#C76A2A]/30 hover:border-[#C76A2A] transition-colors">
            <h3 className="text-2xl font-bold text-[#1E1E1E] mb-4">
              Choose Custom If...
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Check size={20} className="text-[#C76A2A] flex-shrink-0 mt-0.5" />
                <span className="text-[#2F3A2E]">You have a unique vision</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check size={20} className="text-[#C76A2A] flex-shrink-0 mt-0.5" />
                <span className="text-[#2F3A2E]">You need custom features/integrations</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check size={20} className="text-[#C76A2A] flex-shrink-0 mt-0.5" />
                <span className="text-[#2F3A2E]">Design & branding are critical</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check size={20} className="text-[#C76A2A] flex-shrink-0 mt-0.5" />
                <span className="text-[#2F3A2E]">You want a dedicated team behind you</span>
              </li>
            </ul>
            <button className="w-full mt-6 bg-[#C76A2A] text-[#F5F4EF] py-3 rounded-lg hover:bg-[#2F3A2E] transition-colors font-medium">
              Start Custom Project
            </button>
          </div>
        </div>

        <div className="bg-[#2F3A2E] rounded-xl p-12 mt-16 text-center">
          <h3 className="text-2xl font-bold text-[#F5F4EF] mb-4">
            Still Not Sure?
          </h3>
          <p className="text-[#E6E1D6] mb-6 max-w-2xl mx-auto">
            Let's talk. We'll help you decide which path makes sense for your business.
          </p>
          <button className="bg-[#C76A2A] text-[#F5F4EF] px-8 py-3 rounded-lg hover:bg-[#7A8F7A] transition-colors font-medium">
            Get Expert Advice
          </button>
        </div>
      </div>
    </section>
  );
}
