import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Globe, Newspaper, Sprout, FileText, Calculator, Info } from 'lucide-react';

const iconMap = {
  globe: Globe,
  newspaper: Newspaper,
  sprout: Sprout,
  'file-text': FileText,
  calculator: Calculator
};

const GitHubIcon = ({ size = 16, className = "" }) => (
  <svg className={`fill-current ${className}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

export const Works = ({ onSelectProject }) => {
  return (
    <section id="work" className="py-20 relative">
      <div className="container max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="text-xs font-bold text-accentMagenta uppercase tracking-widest bg-accentMagenta/10 px-3.5 py-1 rounded-full border border-accentMagenta/20">
            Featured Projects
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-textPrimary mt-3">
            My Recent <span className="gradient-text">Works</span>
          </h2>
          <p className="text-sm text-textSecondary max-w-xl mx-auto mt-2">
            Handcrafted projects demonstrating end-to-end full-stack capabilities, clean code, API integrations, and intuitive user experiences.
          </p>
        </div>

        {/* Gallery Grid of Project Cards with Browser Frame Style Top Bar (5 Projects) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_DATA.projects.map((project, idx) => {
            const ProjectIcon = iconMap[project.icon] || Globe;
            return (
              <div
                key={project.id}
                className={`group glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-accentMagenta/50 transition-all duration-500 hover:-translate-y-2.5 shadow-glass flex flex-col justify-between ${
                  idx === 0 ? "lg:col-span-2" : ""
                }`}
              >
                {/* Browser Mockup Top Bar with 3 Dots */}
                <div className="bg-[#100824] px-4 py-2.5 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]"></span>
                    <span className="text-[11px] text-textMuted font-mono ml-2">app://{project.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}.dev</span>
                  </div>
                  <span className="text-[10px] font-semibold text-textSecondary bg-white/5 px-2 py-0.5 rounded">
                    {project.category}
                  </span>
                </div>

                {/* Project Banner Visual Header */}
                <div className="relative p-6 bg-gradient-to-br from-[#17102B] to-[#120A24] overflow-hidden border-b border-white/5">
                  <div className={`absolute top-0 right-0 w-36 h-36 bg-gradient-to-br ${project.color} opacity-15 blur-2xl group-hover:opacity-30 transition-opacity`}></div>
                  
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                      <ProjectIcon size={24} />
                    </div>
                    <span className="text-xs font-mono font-bold text-accentTeal bg-accentTeal/10 px-2.5 py-1 rounded-full border border-accentTeal/20">
                      {project.metrics.split('·')[0]}
                    </span>
                  </div>

                  <h3 className="text-xl font-heading font-bold text-textPrimary group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-accentMagenta font-medium mt-0.5">
                    {project.subtitle}
                  </p>
                </div>

                {/* Body Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <p className="text-xs sm:text-sm text-textSecondary leading-relaxed">
                    {project.desc}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium bg-[#100824] text-textSecondary px-2.5 py-1 rounded-lg border border-white/5 group-hover:border-accentViolet/20 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <button
                      onClick={() => onSelectProject(project)}
                      className="text-xs font-semibold text-accentTeal hover:text-white flex items-center gap-1.5 transition-colors focus:outline-none"
                    >
                      <Info size={14} />
                      <span>Quick Info</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-xl bg-white/5 hover:bg-gradient-primary hover:text-white text-textSecondary transition-all duration-300"
                        title="View on GitHub"
                      >
                        <GitHubIcon size={16} />
                      </a>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Works;
