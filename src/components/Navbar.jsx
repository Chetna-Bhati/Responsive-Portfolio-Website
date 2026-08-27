import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';

export const Navbar = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Skills", href: "#skills" },
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 py-4 transition-all duration-300">
      <nav className={`w-full max-w-5xl rounded-full px-5 py-2.5 flex items-center justify-between transition-all duration-300 ${
        scrolled ? 'glass-nav shadow-glass border-white/10' : 'bg-[#17102B]/60 backdrop-blur-md border-white/5'
      }`}>
        {/* Brand Logo */}
        <a href="#home" className="flex items-center gap-2 group text-decoration-none">
          <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center font-heading font-bold text-white text-sm shadow-glow-violet group-hover:scale-105 transition-transform">
            CB
          </div>
          <span className="font-heading font-bold text-base tracking-wide text-textPrimary group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-primary transition-colors">
            Chetna<span className="text-accentMagenta">.</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1 bg-[#100824]/60 rounded-full px-3 py-1 border border-white/5">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.label}
                href={link.href}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-primary text-white shadow-glow-violet font-semibold'
                    : 'text-textSecondary hover:text-textPrimary hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Right Action: Let's Connect Button */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="#contact"
            className="relative group px-4 py-1.5 rounded-full text-xs font-semibold bg-gradient-primary text-white shadow-glow-magenta hover:shadow-glow-violet transition-all duration-300 hover:scale-105"
          >
            <span>Hire Me</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle mobile menu"
          className="md:hidden p-2 text-textSecondary hover:text-textPrimary focus:outline-none"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-20 left-4 right-4 glass-card rounded-2xl p-5 border border-white/10 shadow-2xl z-50 flex flex-col gap-3">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl text-sm font-medium text-textSecondary hover:text-textPrimary hover:bg-white/5 transition-colors flex items-center justify-between"
            >
              <span>{link.label}</span>
              <ChevronRight size={16} className="text-textMuted" />
            </a>
          ))}
          <div className="pt-2 border-t border-white/10 flex gap-2">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-xl text-xs font-semibold bg-gradient-primary text-white shadow-glow-magenta"
            >
              Contact Me
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
