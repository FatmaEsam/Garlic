import { Award, Users, Zap, Shield } from 'lucide-react';

const values = [
  {
    icon: Zap,
    title: 'Speed',
    description: 'We move fast. Your website launches in weeks, not months. Time is money.',
  },
  {
    icon: Users,
    title: 'Partnership',
    description: 'We\'re invested in your success. Your win is our win. We\'re in this together.',
  },
  {
    icon: Shield,
    title: 'Reliability',
    description: 'No disappearing acts. You get dedicated support, clear communication, and consistent quality.',
  },
  {
    icon: Award,
    title: 'Results',
    description: 'We measure success by your metrics: leads generated, conversions, and revenue impact.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 lg:px-8 bg-gradient-to-br from-[#2F3A2E] to-[#1E1E1E]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#F5F4EF] mb-6">
              Meet Garlic
            </h2>
            <div className="space-y-6 text-lg text-[#E6E1D6] leading-relaxed">
              <p>
                We started Garlic because we saw founders and business owners spinning their wheels with bad web experiences. Websites that didn't convert. Slow sites. Designs that looked amateur.
              </p>
              <p>
                So we built a team designed to be your partner in growth. We handle the complexity so you can focus on your business. No technical jargon, just results.
              </p>
              <p>
                Today, we've helped 80+ startups and small businesses launch websites that work. Sites that attract customers. Sites that convert. Sites that grow with your business.
              </p>
            </div>

            <div className="mt-10 flex items-center space-x-6">
              <div className="w-px h-16 bg-[#C76A2A]"></div>
              <div>
                <div className="text-3xl font-bold text-[#C76A2A]">80+</div>
                <div className="text-[#E6E1D6]">Startups Launched</div>
              </div>
              <div className="w-px h-16 bg-[#7A8F7A]"></div>
              <div>
                <div className="text-3xl font-bold text-[#7A8F7A]">3-4 Weeks</div>
                <div className="text-[#E6E1D6]">Average Launch</div>
              </div>
            </div>
          </div>

          <div>
            <div className="grid grid-cols-2 gap-6">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-[#F5F4EF]/5 backdrop-blur-sm rounded-xl p-6 border border-[#7A8F7A]/20 hover:border-[#C76A2A]/50 transition-all hover:bg-[#F5F4EF]/10"
                >
                  <div className="w-12 h-12 bg-[#C76A2A] rounded-lg flex items-center justify-center mb-4">
                    <value.icon size={24} className="text-[#F5F4EF]" />
                  </div>
                  <h3 className="text-lg font-bold text-[#F5F4EF] mb-2">
                    {value.title}
                  </h3>
                  <p className="text-[#E6E1D6]/80 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
