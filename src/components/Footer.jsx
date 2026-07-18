import { Github, Linkedin, Mail, ArrowUp, Terminal, Instagram, Youtube, Phone } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const Footer = () => {
  const { portfolioData } = usePortfolio();
  const { name } = portfolioData.profile;
  const contact = (portfolioData.contacts || [])[0] || {};

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-20 border-t border-white/5 overflow-hidden bg-background">
      {/* Background decoration */}
      <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-full max-w-4xl h-48 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
          <div className="text-center md:text-left">
            <a href="#/" className="inline-flex items-center gap-2 group mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white group-hover:scale-110 transition-transform font-bold font-sans text-xs tracking-tight select-none uppercase">
                Om
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">{name}<span className="text-primary">.</span></span>
            </a>
            <p className="text-muted text-sm max-w-sm mx-auto md:mx-0 leading-relaxed">
              Crafting cinematic visual experiences through premium videography, creative editing, and strategic social media content.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-12 text-sm font-semibold">
            <div className="flex flex-col gap-4 items-center md:items-start">
              <span className="text-white uppercase tracking-widest text-[10px] font-black">Navigation</span>
              <a href="#/" className="text-muted hover:text-primary transition-colors">Home</a>
              <a href="#/about" className="text-muted hover:text-primary transition-colors">About</a>
              <a href="#/work" className="text-muted hover:text-primary transition-colors">Work</a>
              <a href="#/services" className="text-muted hover:text-primary transition-colors">Services</a>
              <a href="#/experience" className="text-muted hover:text-primary transition-colors">Experience</a>
              <a href="#/admin" className="text-muted hover:text-primary transition-colors font-bold text-xs uppercase tracking-wider mt-1 opacity-70 hover:opacity-100">Admin Panel</a>
            </div>
            <div className="flex flex-col gap-4 items-center md:items-start">
              <span className="text-white uppercase tracking-widest text-[10px] font-black">Connect</span>
              <a href={`mailto:${contact.email || 'omghogare125@gmail.com'}`} className="text-muted hover:text-primary transition-colors inline-flex items-center gap-2">
                <Mail size={14} /> Email
              </a>
              <a href={`tel:${contact.phone || '8459708393'}`} className="text-muted hover:text-primary transition-colors inline-flex items-center gap-2">
                <Phone size={14} /> Call
              </a>
              {contact.instagram && (
                <a href={contact.instagram} target="_blank" rel="noreferrer" className="text-muted hover:text-primary transition-colors inline-flex items-center gap-2">
                  <Instagram size={14} /> Instagram
                </a>
              )}
              {contact.linkedin && (
                <a href={contact.linkedin} target="_blank" rel="noreferrer" className="text-muted hover:text-primary transition-colors inline-flex items-center gap-2">
                  <Linkedin size={14} /> LinkedIn
                </a>
              )}
            </div>
          </div>
          
          <button 
            onClick={scrollToTop}
            className="group flex flex-col items-center gap-3 text-[10px] uppercase tracking-widest text-muted hover:text-white transition-all"
          >
            <div className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center group-hover:border-primary/50 group-hover:bg-primary/5 transition-all">
              <ArrowUp size={18} className="group-hover:-translate-y-1 transition-transform" />
            </div>
            Back to top
          </button>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6">
          <p className="text-xs text-muted/50 font-medium">
            &copy; {new Date().getFullYear()} {name}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6 text-[10px] uppercase tracking-tighter text-muted/30">
            <span>Built with React & Tailwind CSS</span>
            <span>Premium UI v2.5</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
