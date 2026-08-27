import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Briefcase, GraduationCap, Award, CheckCircle2 } from 'lucide-react';

export const ExperienceEducation = () => {
  return (
    <section id="experience" className="py-20 relative">
      <div className="container max-w-5xl mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="text-xs font-bold text-accentTeal uppercase tracking-widest bg-accentTeal/10 px-3.5 py-1 rounded-full border border-accentTeal/20">
            Background
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-textPrimary mt-3">
            Experience & <span className="gradient-text">Education</span>
          </h2>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: My Experience (6 Cols) */}
          <div className="md:col-span-6 space-y-6">
            <div className="flex items-center gap-2.5 pb-2 border-b border-white/10">
              <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center text-white shadow-glow-violet">
                <Briefcase size={16} />
              </div>
              <h3 className="text-xl font-heading font-bold text-textPrimary">
                My Experience
              </h3>
            </div>

            <div className="relative pl-6 space-y-8 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-[#7C3AED] before:via-[#D946EF] before:to-transparent">
              {PORTFOLIO_DATA.experience.map((exp, idx) => (
                <div key={idx} className="relative group">
                  {/* Gradient Dot Marker */}
                  <span className="absolute -left-[27px] top-1.5 w-3.5 h-3.5 rounded-full bg-gradient-primary shadow-glow-magenta border-2 border-[#0D0221] group-hover:scale-125 transition-transform"></span>
                  
                  <div className="glass-card rounded-2xl p-5 border border-white/10 hover:border-accentMagenta/40 transition-all duration-300 group-hover:-translate-y-1">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h4 className="text-base font-heading font-bold text-textPrimary group-hover:text-accentMagenta transition-colors">
                        {exp.role}
                      </h4>
                      <span className="text-xs font-mono font-bold text-accentMagenta shrink-0">
                        {exp.period}
                      </span>
                    </div>
                    
                    <p className="text-xs font-semibold text-accentTeal mb-2">
                      {exp.company}
                    </p>
                    
                    <p className="text-xs text-textSecondary leading-relaxed">
                      {exp.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: My Education & Certifications (6 Cols) */}
          <div className="md:col-span-6 space-y-6">
            <div className="flex items-center gap-2.5 pb-2 border-b border-white/10">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#11998E] to-[#38EF7D] flex items-center justify-center text-white shadow-glow-teal">
                <GraduationCap size={16} />
              </div>
              <h3 className="text-xl font-heading font-bold text-textPrimary">
                My Education
              </h3>
            </div>

            {/* Main Degree Card */}
            <div className="glass-card rounded-2xl p-5 border border-white/10 border-l-4 border-l-accentTeal hover:border-accentTeal transition-all duration-300">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-mono font-bold text-accentTeal">
                  {PORTFOLIO_DATA.education.period}
                </span>
              </div>
              <h4 className="text-base font-heading font-bold text-textPrimary">
                {PORTFOLIO_DATA.education.degree}
              </h4>
              <p className="text-xs font-semibold text-textSecondary mt-1">
                {PORTFOLIO_DATA.education.college}
              </p>
              <p className="text-[11px] text-textMuted mt-0.5">
                {PORTFOLIO_DATA.education.university}
              </p>
            </div>

            {/* 5 Certifications List */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-heading font-bold text-textPrimary uppercase tracking-wider flex items-center gap-1.5">
                <Award size={14} className="text-accentMagenta" />
                Certifications (Epsilon Coders Hub)
              </h4>

              <div className="space-y-2">
                {PORTFOLIO_DATA.certifications.map((cert, idx) => (
                  <div
                    key={idx}
                    className="glass-card rounded-xl p-3 border border-white/5 hover:border-accentMagenta/30 flex items-center justify-between gap-3 group transition-all"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-[#100824] flex items-center justify-center text-accentMagenta shrink-0 group-hover:bg-gradient-primary group-hover:text-white transition-colors">
                        <CheckCircle2 size={14} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-textPrimary truncate group-hover:text-accentMagenta transition-colors">
                          {cert.title}
                        </p>
                        <p className="text-[10px] text-textMuted">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>

                    <span className="text-xs font-mono font-semibold text-accentTeal shrink-0">
                      {cert.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default ExperienceEducation;
