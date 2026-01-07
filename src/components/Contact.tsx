import { Mail, Phone, Calendar, CheckCircle } from 'lucide-react';
import React from 'react';

const benefits = [
  'Free 30-minute strategy call',
  'No commitment, no obligation',
  'Honest assessment of your needs',
  'Custom proposal within 48 hours',
];

export default function Contact() {
  const [selectedPath, setSelectedPath] = React.useState<'template' | 'custom' | null>(null);

  return (
    <section id="contact" className="py-24 px-6 lg:px-8 bg-[#F5F4EF]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#1E1E1E] mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-[#2F3A2E]/80 leading-relaxed">
            Whether you want a ready-made template or fully custom solution, let's find the right fit for your business.
          </p>
        </div>

        <div className="mb-12">
          <h3 className="text-xl font-bold text-[#1E1E1E] mb-4 text-center">
            Which path interests you?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <button
              onClick={() => setSelectedPath(selectedPath === 'template' ? null : 'template')}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedPath === 'template'
                  ? 'border-[#7A8F7A] bg-[#7A8F7A]/10'
                  : 'border-[#E6E1D6] bg-white hover:border-[#7A8F7A]'
              }`}
            >
              <div className="font-bold text-[#1E1E1E]">Quick Start</div>
              <div className="text-sm text-[#2F3A2E]/80">Ready-made templates</div>
            </button>
            <button
              onClick={() => setSelectedPath(selectedPath === 'custom' ? null : 'custom')}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedPath === 'custom'
                  ? 'border-[#C76A2A] bg-[#C76A2A]/10'
                  : 'border-[#E6E1D6] bg-white hover:border-[#C76A2A]'
              }`}
            >
              <div className="font-bold text-[#1E1E1E]">Custom Build</div>
              <div className="text-sm text-[#2F3A2E]/80">Fully bespoke solution</div>
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <form className="space-y-6 bg-white rounded-xl p-8 shadow-lg border-2 border-[#E6E1D6]">
              {selectedPath && (
                <div className={`p-4 rounded-lg ${
                  selectedPath === 'template'
                    ? 'bg-[#7A8F7A]/10 border border-[#7A8F7A]'
                    : 'bg-[#C76A2A]/10 border border-[#C76A2A]'
                }`}>
                  <p className={`text-sm font-medium ${
                    selectedPath === 'template'
                      ? 'text-[#2F3A2E]'
                      : 'text-[#1E1E1E]'
                  }`}>
                    {selectedPath === 'template'
                      ? 'You\'re interested in our templates. We\'ll help you find the perfect match and get you live fast!'
                      : 'You\'re interested in a custom solution. Perfect—let\'s discuss your vision and timeline.'}
                  </p>
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-[#2F3A2E] mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#E6E1D6] bg-[#F5F4EF] text-[#1E1E1E] focus:border-[#C76A2A] focus:outline-none transition-colors"
                  placeholder="Jane Smith"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#2F3A2E] mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#E6E1D6] bg-[#F5F4EF] text-[#1E1E1E] focus:border-[#C76A2A] focus:outline-none transition-colors"
                  placeholder="jane@company.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#2F3A2E] mb-2">
                  Company / Business
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#E6E1D6] bg-[#F5F4EF] text-[#1E1E1E] focus:border-[#C76A2A] focus:outline-none transition-colors"
                  placeholder="Your startup name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#2F3A2E] mb-2">
                  What are you looking to build?
                </label>
                <select className="w-full px-4 py-3 rounded-lg border-2 border-[#E6E1D6] bg-[#F5F4EF] text-[#1E1E1E] focus:border-[#C76A2A] focus:outline-none transition-colors">
                  <option value="">Select one...</option>
                  <option>New website from scratch</option>
                  <option>Redesign my existing site</option>
                  <option>E-commerce store</option>
                  <option>SaaS product site</option>
                  <option>Not sure yet</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-[#C76A2A] text-[#F5F4EF] px-8 py-4 rounded-lg hover:bg-[#2F3A2E] transition-all hover:scale-105 font-medium text-lg flex items-center justify-center space-x-2"
              >
                <Calendar size={20} />
                <span>Book Your Free Call</span>
              </button>

              <p className="text-xs text-[#2F3A2E]/60 text-center">
                We typically respond within 2 hours during business hours.
              </p>
            </form>
          </div>

          <div className="space-y-8">
            <div className="bg-gradient-to-br from-[#2F3A2E] to-[#1E1E1E] rounded-xl p-8">
              <h3 className="text-2xl font-bold text-[#F5F4EF] mb-6">
                What You'll Get
              </h3>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle size={20} className="text-[#C76A2A] flex-shrink-0 mt-0.5" />
                    <p className="text-[#E6E1D6]">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#E6E1D6]/30 rounded-xl p-8 border-2 border-[#E6E1D6]">
              <h3 className="text-xl font-bold text-[#1E1E1E] mb-6">
                Other Ways to Reach Us
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Mail size={20} className="text-[#C76A2A] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-medium text-[#1E1E1E]">Email</div>
                    <div className="text-[#2F3A2E]/80">hello@garlic.design</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Phone size={20} className="text-[#C76A2A] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-medium text-[#1E1E1E]">Phone</div>
                    <div className="text-[#2F3A2E]/80">+1 (555) 123-4567</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
