import { ArrowRight, CheckCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-6 lg:px-8 bg-gradient-to-br from-[#F5F4EF] dark:from-[#1E1E1E] to-[#E6E1D6] dark:to-[#2F3A2E] transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 bg-[#C76A2A]/10 dark:bg-[#C76A2A]/20 px-4 py-2 rounded-full border border-[#C76A2A]/20">
              <CheckCircle size={16} className="text-[#C76A2A]" />
              <span className="text-sm font-medium text-[#2F3A2E] dark:text-[#F5F4EF]">Professional Digital Presence</span>
            </div>

            <h2 className="text-5xl lg:text-6xl font-bold text-[#1E1E1E] dark:text-[#F5F4EF] leading-tight">
              Ready-Made Solutions or Fully Custom—
              <span className="text-[#C76A2A]">Your Choice</span>
            </h2>

            <p className="text-lg text-[#2F3A2E]/80 dark:text-[#F5F4EF]/80 leading-relaxed max-w-xl">
              Launch fast with templates. Build bespoke with our team. Either way, your website converts.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a
                href="#templates"
                className="group inline-flex items-center justify-center space-x-2 bg-[#7A8F7A] text-[#F5F4EF] px-8 py-4 rounded-lg hover:bg-[#2F3A2E] dark:hover:bg-[#7A8F7A]/80 transition-all hover:scale-105 font-medium text-lg"
              >
                <span>Browse Templates</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#custom"
                className="group inline-flex items-center justify-center space-x-2 bg-[#C76A2A] text-[#F5F4EF] px-8 py-4 rounded-lg hover:bg-[#2F3A2E] dark:hover:bg-[#C76A2A]/80 transition-all hover:scale-105 font-medium text-lg"
              >
                <span>Start Custom Project</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="flex items-center space-x-12 pt-8 border-t border-[#E6E1D6] dark:border-[#2F3A2E]">
              <div>
                <div className="text-3xl font-bold text-[#C76A2A]">80+</div>
                <div className="text-sm text-[#2F3A2E]/70 dark:text-[#F5F4EF]/70">Startups Launched</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#C76A2A]">3-4 Weeks</div>
                <div className="text-sm text-[#2F3A2E]/70 dark:text-[#F5F4EF]/70">Average Launch</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#C76A2A]">100%</div>
                <div className="text-sm text-[#2F3A2E]/70 dark:text-[#F5F4EF]/70">Ownership Transfer</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#7A8F7A]/20 dark:from-[#7A8F7A]/30 to-[#C76A2A]/20 dark:to-[#C76A2A]/30 blur-3xl"></div>
            <div className="relative bg-[#2F3A2E] dark:bg-[#1E1E1E] rounded-2xl p-8 shadow-2xl border border-[#7A8F7A]/30 dark:border-[#7A8F7A]/50 overflow-hidden">
              {/* Image Background */}
              <div className="absolute inset-0 opacity-20 dark:opacity-30">
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80" 
                  alt="Digital Solutions" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Content Overlay */}
             <div className="relative z-10 space-y-4">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-[#C76A2A]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#7A8F7A]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#E6E1D6] dark:bg-[#F5F4EF]"></div>
                </div>
                <div className="bg-[#1E1E1E]/80 dark:bg-[#2F3A2E]/80 backdrop-blur-sm rounded-lg p-6 space-y-3">
                  <div className="h-4 bg-[#7A8F7A]/30 dark:bg-[#7A8F7A]/40 rounded w-3/4"></div>
                  <div className="h-4 bg-[#C76A2A]/30 dark:bg-[#C76A2A]/40 rounded w-full"></div>
                  <div className="h-4 bg-[#7A8F7A]/30 dark:bg-[#7A8F7A]/40 rounded w-5/6"></div>
                  <div className="grid grid-cols-3 gap-3 pt-4">
                    <div className="h-20 bg-[#C76A2A]/20 dark:bg-[#C76A2A]/30 rounded"></div>
                    <div className="h-20 bg-[#7A8F7A]/20 dark:bg-[#7A8F7A]/30 rounded"></div>
                    <div className="h-20 bg-[#C76A2A]/20 dark:bg-[#C76A2A]/30 rounded"></div>
                  </div>
                </div>
                <div className="flex space-x-3">
                  <div className="flex-1 h-12 bg-[#7A8F7A]/20 dark:bg-[#7A8F7A]/30 rounded-lg"></div>
                  <div className="w-12 h-12 bg-[#C76A2A]/30 dark:bg-[#C76A2A]/40 rounded-lg"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
