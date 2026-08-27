import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { User, GraduationCap, MapPin } from 'lucide-react';

export const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container max-w-5xl mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="text-xs font-bold text-accentTeal uppercase tracking-widest bg-accentTeal/10 px-3.5 py-1 rounded-full border border-accentTeal/20">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-textPrimary mt-3">
            Building With <span className="gradient-text">Precision & Passion</span>
          </h2>
        </div>

        {/* Split Grid: Left Bio / Right Education Card */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Bio Narrative (7 cols) */}
          <div className="md:col-span-7 glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between border border-white/10 hover:border-accentViolet/40 transition-all duration-300">
            <div>
              <div className="flex items-center gap-2 mb-4 text-accentMagenta font-semibold text-sm">
                <User size={18} />
                <span>Who I Am</span>
              </div>
              <p className="text-sm sm:text-base text-textPrimary leading-relaxed mb-4">
                {PORTFOLIO_DATA.bio}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-6 mt-6 border-t border-white/10">
              <div>
                <span className="text-xs text-textMuted block">Location</span>
                <span className="text-sm font-semibold text-textPrimary flex items-center gap-1.5 mt-0.5">
                  <MapPin size={14} className="text-accentMagenta" /> Nagpur, Maharashtra
                </span>
              </div>
              <div>
                <span className="text-xs text-textMuted block">Opportunity</span>
                <span className="text-sm font-semibold text-accentTeal flex items-center gap-1.5 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-accentTeal animate-pulse"></span> Full-Time / Intern
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Education Card with Gradient Left Border (5 cols) */}
          <div className="md:col-span-5 glass-card rounded-2xl p-6 sm:p-8 relative overflow-hidden border border-white/10 border-l-4 border-l-accentMagenta flex flex-col justify-between hover:border-accentMagenta transition-all duration-300 group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accentMagenta/10 rounded-full blur-2xl pointer-events-none"></div>
            
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center text-white shadow-glow-magenta">
                  <GraduationCap size={20} />
                </div>
                <span className="text-xs font-mono text-accentTeal font-bold bg-[#140D2A] px-2.5 py-1 rounded-full border border-accentTeal/20">
                  {PORTFOLIO_DATA.educationShort.duration}
                </span>
              </div>

              <h3 className="text-lg font-heading font-bold text-textPrimary leading-snug mb-2 group-hover:text-accentMagenta transition-colors">
                {PORTFOLIO_DATA.educationShort.degree}
              </h3>
              <p className="text-xs font-semibold text-accentTeal mb-3">
                Information Technology
              </p>
              
              <p className="text-xs text-textSecondary leading-relaxed mb-4">
                <strong className="text-textPrimary">KDK College of Engineering</strong><br />
                RashtraSant Tukdoji Maharaj University, Nagpur
              </p>

              <div className="bg-[#100824]/60 rounded-xl p-3 border border-white/5">
                <span className="text-[11px] font-semibold text-textMuted block mb-1">Key Disciplines</span>
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-textSecondary">Data Structures</span>
                  <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-textSecondary">OOP (Java)</span>
                  <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-textSecondary">DBMS / MySQL</span>
                  <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-textSecondary">Web Technologies</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-textMuted">Graduation Year</span>
              <span className="text-xs font-semibold text-textPrimary">2026</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
