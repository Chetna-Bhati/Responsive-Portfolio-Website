import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Skills = () => {
  return (
    <section id="skills" className="py-20 relative">
      <div className="container max-w-5xl mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="text-xs font-bold text-accentTeal uppercase tracking-widest bg-accentTeal/10 px-3.5 py-1 rounded-full border border-accentTeal/20">
            Core Competencies
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-textPrimary mt-3">
            My <span className="gradient-text">Skills</span>
          </h2>
        </div>

        {/* 1. Circular Gradient-Ring Progress Badges for: Java, React, Node.js, MySQL, Git */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-12">
          {PORTFOLIO_DATA.primarySkills.map((skill) => (
            <div
              key={skill.name}
              className="glass-card rounded-2xl p-5 text-center flex flex-col items-center border border-white/10 hover:border-accentMagenta/50 hover:shadow-glow-magenta/30 hover:-translate-y-2 transition-all duration-300 group cursor-default"
            >
              {/* Conic Ring Wrapper */}
              <div
                className="relative w-20 h-20 rounded-full flex items-center justify-center p-1.5 mb-3 transition-transform group-hover:scale-105"
                style={{
                  background: `conic-gradient(${skill.color} ${skill.percent * 3.6}deg, #1E1533 0deg)`
                }}
              >
                {/* Inner Circle */}
                <div className="w-full h-full rounded-full bg-[#130B24] flex flex-col items-center justify-center shadow-inner">
                  <span className="text-base font-heading font-extrabold text-textPrimary">
                    {skill.percent}%
                  </span>
                </div>
              </div>

              <h3 className="text-sm font-heading font-bold text-textPrimary group-hover:text-accentMagenta transition-colors">
                {skill.name}
              </h3>
            </div>
          ))}
        </div>

        {/* 2. Smaller Pill Chips for the rest: C, C++, HTML, CSS, Bootstrap, REST APIs, JSON, OOP, DBMS, Algorithms */}
        <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/10 text-center">
          <h3 className="text-sm font-heading font-bold text-textPrimary mb-4 uppercase tracking-wider">
            Additional Technologies & Knowledge
          </h3>

          <div className="flex flex-wrap justify-center gap-2.5">
            {PORTFOLIO_DATA.secondarySkills.map((skill) => (
              <div
                key={skill}
                className="px-4 py-2 rounded-xl bg-[#100824]/90 border border-white/10 hover:border-accentMagenta/50 hover:bg-white/5 text-xs sm:text-sm font-medium text-textPrimary hover:text-transparent hover:bg-clip-text hover:bg-gradient-primary transition-all duration-200 flex items-center gap-2 group cursor-default"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accentTeal group-hover:bg-accentMagenta transition-colors"></span>
                <span>{skill}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;
