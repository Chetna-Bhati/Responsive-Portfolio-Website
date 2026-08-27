import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Mail, Phone, MapPin, Send, Check } from 'lucide-react';
import confetti from 'canvas-confetti';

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

export const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ submitted: false, loading: false, error: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ submitted: false, loading: false, error: "Please fill in all fields." });
      return;
    }

    setStatus({ submitted: false, loading: true, error: "" });

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#7C3AED', '#D946EF', '#00D9C0', '#ffffff']
      });
    } catch (err) {
      console.log(err);
    }

    setTimeout(() => {
      setStatus({ submitted: true, loading: false, error: "" });
      setFormData({ name: "", email: "", message: "" });
    }, 800);
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="container max-w-4xl mx-auto px-4 relative z-10">
        
        {/* Centered Glass Panel with Gradient Border */}
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-white/10 relative overflow-hidden shadow-2xl">
          
          {/* Top ambient glow */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 bg-gradient-to-br from-accentViolet/25 to-accentMagenta/25 rounded-full blur-3xl pointer-events-none"></div>

          {/* Header */}
          <div className="text-center max-w-xl mx-auto mb-10 relative z-10">
            <span className="text-xs font-bold text-accentTeal uppercase tracking-widest bg-accentTeal/10 px-3.5 py-1 rounded-full border border-accentTeal/20">
              Connect
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-textPrimary mt-3">
              Let's build something <span className="gradient-text">together</span>
            </h2>
          </div>

          {/* Two-Column: Contact Details & Form */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start relative z-10">
            
            {/* Left: Contact Details */}
            <div className="md:col-span-5 space-y-4">
              {/* Email */}
              <a
                href={`mailto:${PORTFOLIO_DATA.contacts.email}`}
                className="flex items-center gap-3.5 p-3.5 rounded-2xl glass-card border border-white/5 hover:border-accentMagenta/40 hover:bg-white/5 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center text-white shadow-glow-magenta group-hover:scale-105 transition-transform">
                  <Mail size={18} />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] text-textMuted block">Email</span>
                  <span className="text-xs font-bold text-textPrimary group-hover:text-accentMagenta transition-colors truncate block">
                    {PORTFOLIO_DATA.contacts.email}
                  </span>
                </div>
              </a>

              {/* Phone */}
              <a
                href={`tel:${PORTFOLIO_DATA.contacts.phone}`}
                className="flex items-center gap-3.5 p-3.5 rounded-2xl glass-card border border-white/5 hover:border-accentTeal/40 hover:bg-white/5 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#11998E] to-[#38EF7D] flex items-center justify-center text-white shadow-glow-teal group-hover:scale-105 transition-transform">
                  <Phone size={18} />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] text-textMuted block">Phone</span>
                  <span className="text-xs font-bold text-textPrimary group-hover:text-accentTeal transition-colors">
                    {PORTFOLIO_DATA.contacts.phone}
                  </span>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-3.5 p-3.5 rounded-2xl glass-card border border-white/5">
                <div className="w-10 h-10 rounded-xl bg-[#100824] flex items-center justify-center text-accentMagenta">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="text-[11px] text-textMuted block">Location</span>
                  <span className="text-xs font-bold text-textPrimary">
                    Nagpur, Maharashtra
                  </span>
                </div>
              </div>

              {/* Social Chips (LinkedIn & GitHub) */}
              <div className="pt-2 flex gap-2">
                <a
                  href={PORTFOLIO_DATA.contacts.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl glass-card text-xs font-semibold text-textSecondary hover:text-white hover:border-accentViolet/50 transition-colors group"
                >
                  <LinkedInIcon size={15} className="group-hover:text-[#0A66C2] transition-colors" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PORTFOLIO_DATA.contacts.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl glass-card text-xs font-semibold text-textSecondary hover:text-white hover:border-accentMagenta/50 transition-colors group"
                >
                  <GitHubIcon size={15} className="group-hover:text-white transition-colors" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Right: Simple Contact Form (Name, Email, Message) */}
            <div className="md:col-span-7 bg-[#100824]/80 rounded-2xl p-6 border border-white/10">
              {status.submitted ? (
                <div className="py-8 text-center space-y-3">
                  <div className="w-14 h-14 rounded-full bg-gradient-primary flex items-center justify-center text-white shadow-glow-magenta mx-auto">
                    <Check size={28} />
                  </div>
                  <h4 className="text-lg font-heading font-bold text-textPrimary">Message Sent!</h4>
                  <p className="text-xs text-textSecondary max-w-xs mx-auto">
                    Thank you for reaching out, Chetna will connect with you soon.
                  </p>
                  <button
                    onClick={() => setStatus({ submitted: false, loading: false, error: "" })}
                    className="mt-4 px-5 py-2 rounded-full text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {status.error && (
                    <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium">
                      {status.error}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-medium text-textSecondary mb-1">Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your Name"
                      className="w-full bg-[#1A1133] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-textPrimary placeholder-textMuted focus:outline-none focus:border-accentMagenta focus:ring-1 focus:ring-accentMagenta transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-textSecondary mb-1">Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your.email@example.com"
                      className="w-full bg-[#1A1133] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-textPrimary placeholder-textMuted focus:outline-none focus:border-accentMagenta focus:ring-1 focus:ring-accentMagenta transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-textSecondary mb-1">Message</label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Your message here..."
                      className="w-full bg-[#1A1133] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-textPrimary placeholder-textMuted focus:outline-none focus:border-accentMagenta focus:ring-1 focus:ring-accentMagenta transition-all resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={status.loading}
                    className="w-full py-3 rounded-full text-xs sm:text-sm font-bold bg-gradient-primary text-white shadow-glow-magenta hover:shadow-glow-violet hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    {status.loading ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <span>Send a message</span>
                        <Send size={16} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
