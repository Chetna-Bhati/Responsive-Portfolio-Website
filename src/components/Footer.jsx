import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { MessageCircle, Mail, ArrowUp } from 'lucide-react';

const GitHubIcon = ({ size = 18, className = "" }) => (
  <svg className={`fill-current ${className}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedInIcon = ({ size = 18, className = "" }) => (
  <svg className={`fill-current ${className}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#090117] py-10 relative z-10">
      <div className="container max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Left Copyright Text */}
        <div className="text-center sm:text-left">
          <p className="text-xs sm:text-sm text-textSecondary">
            Created by <strong className="text-textPrimary font-semibold">Chetna Bhati</strong>
          </p>
        </div>

        {/* Bottom Right Icons: GitHub, LinkedIn, Message/WhatsApp, Email & Back to Top */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* GitHub */}
          <a
            href={PORTFOLIO_DATA.contacts.github}
            target="_blank"
            rel="noreferrer"
            className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-textSecondary hover:text-white hover:bg-gradient-primary transition-all duration-300"
            title="GitHub Profile"
          >
            <GitHubIcon size={16} />
          </a>

          {/* LinkedIn */}
          <a
            href={PORTFOLIO_DATA.contacts.linkedin}
            target="_blank"
            rel="noreferrer"
            className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-textSecondary hover:text-white hover:bg-gradient-primary transition-all duration-300"
            title="LinkedIn Profile"
          >
            <LinkedInIcon size={16} />
          </a>

          {/* WhatsApp / Message */}
          <a
            href={PORTFOLIO_DATA.contacts.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-textSecondary hover:text-white hover:bg-[#25D366] transition-all duration-300"
            title="Message on WhatsApp"
          >
            <MessageCircle size={16} />
          </a>

          {/* Email */}
          <a
            href={`mailto:${PORTFOLIO_DATA.contacts.email}`}
            className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-textSecondary hover:text-white hover:bg-gradient-primary transition-all duration-300"
            title="Send Email"
          >
            <Mail size={16} />
          </a>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            aria-label="Back to Top"
            className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/15 flex items-center justify-center text-textSecondary hover:text-white transition-all ml-1.5"
          >
            <ArrowUp size={16} />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
