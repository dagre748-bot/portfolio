import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, Terminal, LayoutDashboard } from 'lucide-react';
import { cn } from '../lib/utils';
import GradientText from './ui/GradientText';
import ThemeToggle from './ui/ThemeToggle';
import { usePortfolio } from '../context/PortfolioContext';

const Navbar = () => {
  const { portfolioData } = usePortfolio();
  const { name } = portfolioData.profile;
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem('admin_session') === 'true');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    // Also listen for admin session changes
    const handleStorage = () => setIsAdmin(localStorage.getItem('admin_session') === 'true');
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const navLinks = [
    { name: 'Home', href: '#/' },
    { name: 'About', href: '#/about' },
    { name: 'Work', href: '#/work' },
    { name: 'Services', href: '#/services' },
    { name: 'Experience', href: '#/experience' },
    { name: 'Contact', href: '#/contact' },
  ];

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500",
        scrolled 
          ? "bg-background/80 backdrop-blur-md border-b border-white/5 py-4" 
          : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white group-hover:scale-110 transition-transform font-black font-sans text-sm tracking-tight select-none uppercase">
            Om
          </div>
          <span className="text-xl font-bold tracking-tight hidden sm:block">
            {name}<span className="text-primary">.</span>
          </span>
        </a>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="px-4 py-2 text-sm font-medium text-muted hover:text-foreground transition-colors relative group"
            >
              {link.name}
              <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform" />
            </a>
          ))}
          
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <div className="h-4 w-[1px] bg-white/10 mx-2" />
            {isAdmin && (
              <a
                href="#/admin"
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-black uppercase tracking-widest hover:bg-primary/20 transition-all"
              >
                <LayoutDashboard size={13} /> Dashboard
              </a>
            )}
            <a 
              href="#/contact" 
              className="ml-2 px-5 py-2 rounded-full bg-white text-black text-sm font-bold hover:bg-opacity-90 transition-all active:scale-95 whitespace-nowrap"
            >
              Let's Talk
            </a>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button 
          type="button"
          className="md:hidden p-3 text-muted hover:text-white transition-all relative z-50 cursor-pointer select-none active:scale-95 flex items-center justify-center" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} className="pointer-events-none" /> : <Menu size={24} className="pointer-events-none" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div className={cn(
        "md:hidden fixed top-full inset-x-0 bg-background/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-4 transition-all duration-300 origin-top",
        isOpen ? "translate-y-0 opacity-100 visible" : "-translate-y-10 opacity-0 invisible"
      )}>
        {navLinks.map((link) => (
          <a 
            key={link.name} 
            href={link.href} 
            className="text-lg font-medium text-muted hover:text-primary py-2 px-4 rounded-lg hover:bg-white/5 transition-all"
            onClick={() => setIsOpen(false)}
          >
            {link.name}
          </a>
        ))}
        <div className="pt-4 border-t border-white/5 flex items-center justify-between px-4">
          <a 
            href="#/contact" 
            className="px-5 py-2 rounded-full bg-white text-black text-sm font-bold hover:bg-opacity-90 transition-all active:scale-95"
            onClick={() => setIsOpen(false)}
          >
            Let's Talk
          </a>
          {isAdmin && (
            <a
              href="#/admin"
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-black uppercase tracking-widest"
              onClick={() => setIsOpen(false)}
            >
              <LayoutDashboard size={13} /> Dashboard
            </a>
          )}
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
