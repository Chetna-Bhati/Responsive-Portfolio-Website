import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { PlayCircle, ArrowDown, Mail, Award, Briefcase, Atom, Coffee, Database, Sprout } from 'lucide-react';
import heroCharacterImg from '../assets/hero-character.jpg';

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      <div className="container max-w-6xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          
          {/* LEFT COLUMN: Text Content + 3D Character Overlay (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center relative">
            
            {/* 1. Small Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1F143B] border border-[#7C3AED]/40 text-xs font-semibold text-[#F5F3FF] w-max mb-4 shadow-glow-violet/30 hover:border-accentMagenta transition-colors">
              <span className="w-2 h-2 rounded-full bg-accentTeal animate-ping inline-block"></span>
              <PlayCircle size={13} className="text-accentTeal" />
              <span className="tracking-wider uppercase text-[11px] text-[#00D9C0] font-bold">PORTFOLIO</span>
              <span className="text-textMuted">•</span>
              <span className="text-textSecondary text-[11px]">Available for Opportunities</span>
            </div>

            {/* 2. Giant Bold Name with Gradient Accent Dot */}
            <h1 className="font-heading font-extrabold text-4xl sm:text-6xl xl:text-7xl tracking-tight text-textPrimary leading-none mb-3">
              CHETNA BHATI
              <span className="inline-block ml-1 text-transparent bg-clip-text bg-gradient-primary">.</span>
            </h1>

            {/* 3. Core Stack Gradient Pills Row */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              {PORTFOLIO_DATA.corePills.map((pill) => (
                <span
                  key={pill.label}
                  className={`px-3.5 py-1 rounded-full text-xs font-bold text-white shadow-md bg-gradient-to-r ${pill.bg} hover:scale-105 transition-transform cursor-default`}
                >
                  {pill.label}
                </span>
              ))}
            </div>

            {/* 4. Subheading */}
            <p className="text-lg sm:text-xl font-subheading font-medium text-[#D1CEE2] mb-5">
              {PORTFOLIO_DATA.tagline}
            </p>

            {/* 5. Four Short Bullet Points with Gradient Dots */}
            <div className="grid grid-cols-2 gap-2.5 mb-6 max-w-lg">
              {PORTFOLIO_DATA.heroBullets.map((bullet, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-textSecondary font-medium">
                  <span className="w-2 h-2 rounded-full bg-gradient-primary shadow-glow-magenta shrink-0"></span>
                  <span>{bullet}</span>
                </div>
              ))}
            </div>

            {/* 3D Character Illustration Overlay (Anchored Bottom-Left, partially overlapping) */}
            <div className="flex items-center gap-4 p-3 rounded-2xl glass-card border border-white/10 bg-[#17102B]/85 max-w-md shadow-card-float mb-6">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden shrink-0 border border-accentMagenta/30 shadow-glow-magenta/30 bg-[#0D0221]">
                <img
                  src={heroCharacterImg}
                  alt="3D illustrated cartoon character representing Chetna Bhati giving a thumbs up"
                  className="w-full h-full object-cover object-center transform hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0221]/60 via-transparent to-transparent pointer-events-none"></div>
              </div>
              <div>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="w-2 h-2 rounded-full bg-accentTeal animate-ping"></span>
                  <span className="text-[11px] font-bold text-accentTeal uppercase tracking-wider">Chetna Bhati</span>
                </div>
                <p className="text-xs text-textSecondary leading-relaxed">
                  "Passionate about turning complex requirements into clean, high-performance software."
                </p>
              </div>
            </div>

            {/* Call to Actions */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <a
                href="#work"
                className="px-6 py-3 rounded-full text-xs sm:text-sm font-bold bg-gradient-primary text-white shadow-glow-magenta hover:shadow-glow-violet hover:scale-105 transition-all duration-300 flex items-center gap-2"
              >
                <span>Explore My Work</span>
                <ArrowDown size={16} />
              </a>
              <a
                href="#contact"
                className="px-6 py-3 rounded-full text-xs sm:text-sm font-semibold glass-card text-textPrimary border border-white/10 hover:border-accentMagenta/50 hover:bg-white/5 hover:scale-105 transition-all duration-300 flex items-center gap-2"
              >
                <span>Get in Touch</span>
                <Mail size={16} />
              </a>
            </div>

            {/* 6. Stats Row Below: 4 Small Glass Stat Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-2">
              {PORTFOLIO_DATA.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="glass-card rounded-xl p-3 text-center border border-white/5 hover:border-accentViolet/40 transition-all duration-300 group hover:-translate-y-1"
                >
                  <div className="text-xl sm:text-2xl font-heading font-extrabold gradient-text group-hover:scale-105 transition-transform">
                    {stat.value}
                  </div>
                  <div className="text-[11px] text-textSecondary font-medium mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* RIGHT COLUMN: Stacked Floating Mockup Browser Cards (5 Cols) */}
          <div className="lg:col-span-5 relative flex justify-center items-center py-6 lg:py-0 card-perspective">
            
            {/* Central Glow behind floating cards */}
            <div className="absolute w-72 h-72 rounded-full bg-gradient-to-r from-accentViolet/30 to-accentMagenta/30 blur-[90px] pointer-events-none"></div>

            {/* Floating Cards Container */}
            <div className="relative w-full max-w-md h-[440px] flex flex-col justify-center items-center">
              
              {/* CARD 1 (Top / Skills Preview) - Rotated -3 deg */}
              <div className="absolute top-2 w-[88%] sm:w-[92%] glass-card rounded-2xl p-4 border border-[#7C3AED]/30 shadow-card-float animate-float-slow transform -rotate-3 hover:rotate-0 hover:scale-105 hover:z-30 transition-all duration-300 cursor-pointer">
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]"></span>
                    <span className="text-[11px] text-textMuted font-mono ml-2">skills.config.ts</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold text-accentTeal bg-accentTeal/10 px-2 py-0.5 rounded">Core Tech</span>
                </div>
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="flex items-center gap-1.5 text-textPrimary"><Atom size={13} className="text-cyan-400" /> React.js</span>
                      <span className="text-accentMagenta font-mono">90%</span>
                    </div>
                    <div className="w-full bg-[#100824] h-1.5 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-[#00C9FF] to-[#D946EF] h-full rounded-full w-[90%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="flex items-center gap-1.5 text-textPrimary"><Coffee size={13} className="text-orange-400" /> Java / Spring</span>
                      <span className="text-accentViolet font-mono">85%</span>
                    </div>
                    <div className="w-full bg-[#100824] h-1.5 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-[#FF5E62] to-[#7C3AED] h-full rounded-full w-[85%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="flex items-center gap-1.5 text-textPrimary"><Database size={13} className="text-emerald-400" /> MySQL & DBMS</span>
                      <span className="text-accentTeal font-mono">85%</span>
                    </div>
                    <div className="w-full bg-[#100824] h-1.5 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-[#11998E] to-[#00D9C0] h-full rounded-full w-[85%]"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* CARD 2 (Middle / Project Snapshot) - Rotated +2 deg */}
              <div className="absolute top-36 w-[94%] sm:w-[98%] glass-card rounded-2xl p-4 border border-[#D946EF]/30 shadow-2xl animate-float-medium transform rotate-2 hover:rotate-0 hover:scale-105 hover:z-30 transition-all duration-300 cursor-pointer bg-[#1A1133]/90">
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]"></span>
                    <span className="text-[11px] text-textMuted font-mono ml-2">projects/agri-predict</span>
                  </div>
                  <span className="text-[10px] font-bold text-accentMagenta bg-accentMagenta/10 px-2 py-0.5 rounded">Featured ML</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#11998E] to-[#38EF7D] flex items-center justify-center shrink-0 text-white shadow-glow-teal">
                    <Sprout size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-heading font-bold text-textPrimary truncate">Agriculture Prediction System</h4>
                    <p className="text-[11px] text-textSecondary line-clamp-2 mt-0.5">
                      Python data analysis platform for crop yield forecasting and farm resource management.
                    </p>
                    <div className="flex gap-1.5 mt-2">
                      <span className="text-[9px] bg-white/5 border border-white/10 px-2 py-0.5 rounded text-textSecondary">Python</span>
                      <span className="text-[9px] bg-white/5 border border-white/10 px-2 py-0.5 rounded text-textSecondary">ML</span>
                      <span className="text-[9px] bg-white/5 border border-white/10 px-2 py-0.5 rounded text-textSecondary">MySQL</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* CARD 3 (Bottom / Experience & Cert Badge) - Rotated -1 deg */}
              <div className="absolute top-72 w-[88%] sm:w-[92%] glass-card rounded-2xl p-4 border border-[#00D9C0]/30 shadow-card-float animate-float-fast transform -rotate-1 hover:rotate-0 hover:scale-105 hover:z-30 transition-all duration-300 cursor-pointer bg-[#140D2A]/90">
                <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2.5">
                  <div className="flex items-center gap-2">
                    <Briefcase size={14} className="text-accentTeal" />
                    <span className="text-xs font-bold text-textPrimary">DX4 IT Solution Pvt. Ltd.</span>
                  </div>
                  <span className="text-[10px] font-mono text-textMuted">2025–2026</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-textSecondary">Web & Backend Developer</p>
                    <p className="text-[10px] text-accentTeal mt-0.5">5x Certified by Epsilon Coders Hub</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-white shadow-glow-magenta">
                    <Award size={16} />
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
