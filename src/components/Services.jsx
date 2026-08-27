import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ArrowRight } from 'lucide-react';

export const Services = () => {
  return (
    <section id="services" className="py-20 relative">
      <div className="container max-w-5xl mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="text-xs font-bold text-accentMagenta uppercase tracking-widest bg-accentMagenta/10 px-3.5 py-1 rounded-full border border-accentMagenta/20">
            What I Offer
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-textPrimary mt-3">
            My Quality <span className="gradient-text">Services</span>
          </h2>
        </div>

        {/* Numbered Glass Panel Rows (01–04) with Slide-Right Hover Effect */}
        <div className="space-y-4">
          {PORTFOLIO_DATA.services.map((service) => (
            <div
              key={service.id}
              className="group glass-card rounded-2xl p-6 sm:p-7 border border-white/10 hover:border-accentMagenta/50 transition-all duration-300 hover:translate-x-2.5 shadow-glass cursor-pointer"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                
                {/* Left: Number Badge + Details */}
                <div className="flex items-start gap-4 sm:gap-6 flex-1">
                  <span className="text-2xl sm:text-3xl font-heading font-extrabold gradient-text bg-gradient-primary px-3 py-1 rounded-xl bg-white/5 border border-white/10 shrink-0 group-hover:scale-110 group-hover:shadow-glow-magenta transition-all">
                    {service.id}
                  </span>
                  
                  <div className="space-y-1.5 flex-1">
                    <h3 className="text-lg sm:text-xl font-heading font-bold text-textPrimary group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-textSecondary leading-relaxed max-w-2xl">
                      {service.desc}
                    </p>
                  </div>
                </div>

                {/* Right: Tech Stack Pills & Arrow */}
                <div className="flex items-center justify-between sm:justify-end gap-3 sm:pl-4 border-t sm:border-t-0 pt-3 sm:pt-0 border-white/5">
                  <div className="flex flex-wrap gap-1.5">
                    {service.tech.map((t) => (
                      <span key={t} className="text-[11px] font-medium bg-[#100824] text-textSecondary px-2.5 py-1 rounded-lg border border-white/5 group-hover:border-accentViolet/30 transition-colors">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-textMuted group-hover:text-white group-hover:bg-gradient-primary transition-all group-hover:translate-x-1">
                    <ArrowRight size={16} />
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
