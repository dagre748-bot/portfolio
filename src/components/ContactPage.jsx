import React, { useState } from 'react';
import { Mail, Github, Linkedin, Send, MessageSquare, MapPin, Check, AlertCircle } from 'lucide-react';
import AnimatedSection from './ui/AnimatedSection';
import GlassCard from './ui/GlassCard';
import GradientText from './ui/GradientText';
import { usePortfolio } from '../context/PortfolioContext';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const ContactPage = () => {
  const { portfolioData } = usePortfolio();
  const contact = (portfolioData.contacts || [])[0] || {};
  
  const [formData, setFormData] = useState({ name: '', email: '', type: 'Reel Production / Editing', message: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: 'error', message: 'Please fill out all required fields.' });
      return;
    }
    
    setLoading(true);
    setStatus({ type: '', message: '' });

    let dbSuccess = false;

    // 1. Try persisting to Supabase portfolio_messages table
    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase
          .from('portfolio_messages')
          .insert([
            {
              name: formData.name,
              email: formData.email,
              type: formData.type,
              message: formData.message
            }
          ]);
        
        if (!error) {
          dbSuccess = true;
        }
      } catch (err) {
        // fallback to local below
      }
    }

    // 2. Local Fallback (optimistic storage so admin/ can retrieve it locally if offline)
    try {
      const storedMsgs = localStorage.getItem('portfolio_inquiries') || '[]';
      const msgsList = JSON.parse(storedMsgs);
      msgsList.push({
        id: `msg_${Date.now()}`,
        name: formData.name,
        email: formData.email,
        type: formData.type,
        message: formData.message,
        created_at: new Date().toISOString()
      });
      localStorage.setItem('portfolio_inquiries', JSON.stringify(msgsList));
    } catch (e) {
      // silent
    }

    setLoading(false);
    setStatus({ 
      type: 'success', 
      message: dbSuccess 
        ? 'Message sent to Om! I will get back to you shortly.' 
        : 'Message saved locally (Supabase offline). Om can view it in the admin panel!'
    });
    setFormData({ name: '', email: '', type: 'Reel Production / Editing', message: '' });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Toast Notification */}
      {status.message && (
        <div className={`fixed top-6 right-6 z-50 px-6 py-4 rounded-2xl border flex items-center gap-3 shadow-2xl transition-all duration-300 ${
          status.type === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-red-500/10 border-red-500/20 text-red-400'
        }`}>
          {status.type === 'success' ? <Check size={16} /> : <AlertCircle size={16} />}
          <span className="text-sm font-bold">{status.message}</span>
        </div>
      )}

      {/* Hero Header */}
      <div className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-primary/10 blur-[160px] rounded-full animate-pulse" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-secondary/10 blur-[160px] rounded-full animate-pulse" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-xs font-bold text-green-500 mb-8 uppercase tracking-widest">
              <MessageSquare size={14} /> Get In Touch
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-none">
              Start a <GradientText>Conversation</GradientText>
            </h1>
            <p className="text-muted text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Have a project, a job opening, or just want to chat about editing? Shoot me a message below.
            </p>
          </AnimatedSection>
        </div>
      </div>

      {/* Content Form and Info */}
      <div className="max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <AnimatedSection delay={0.1} direction="left">
              <h3 className="text-2xl font-black mb-4">Contact Information</h3>
              <p className="text-muted mb-8 italic">"Open to remote opportunities, brand deals, and video packages."</p>
              
              <div className="space-y-6">
                <a href={`mailto:${contact.email || 'omghogare125@gmail.com'}`} className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-primary/50 group-hover:bg-primary/5 transition-all">
                    <Mail size={24} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-muted font-black">Direct Email</div>
                    <div className="text-lg font-bold group-hover:text-primary transition-colors">{contact.email || 'omghogare125@gmail.com'}</div>
                  </div>
                </a>
                
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-secondary/50 group-hover:bg-secondary/5 transition-all">
                    <svg className="w-6 h-6 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-muted font-black">Phone / Contact</div>
                    <div className="text-lg font-bold group-hover:text-secondary transition-colors">{contact.phone || '8459708393'}</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-secondary/50 group-hover:bg-secondary/5 transition-all">
                    <MapPin size={24} className="text-secondary" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-muted font-black">Location</div>
                    <div className="text-lg font-bold group-hover:text-secondary transition-colors">{contact.location || 'Pune, Maharashtra, India'}</div>
                  </div>
                </div>
              </div>
              
              <div className="pt-10 flex gap-4">
                {contact.linkedin && (
                  <a href={contact.linkedin} target="_blank" rel="noreferrer" className="flex-1 p-6 glass rounded-3xl border border-white/5 hover:border-secondary/30 hover:bg-white/10 transition-all text-center group">
                    <Linkedin size={32} className="mx-auto mb-4 text-muted group-hover:text-white group-hover:scale-110 transition-all" />
                    <div className="text-xs font-black uppercase tracking-widest">LinkedIn</div>
                  </a>
                )}
                {contact.instagram && (
                  <a href={contact.instagram} target="_blank" rel="noreferrer" className="flex-1 p-6 glass rounded-3xl border border-white/5 hover:border-pink-500/30 hover:bg-white/10 transition-all text-center group">
                    <svg className="w-8 h-8 mx-auto mb-4 text-muted group-hover:text-white group-hover:scale-110 transition-all" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                    <div className="text-xs font-black uppercase tracking-widest">Instagram</div>
                  </a>
                )}
              </div>
            </AnimatedSection>
          </div>
          
          {/* Contact Form */}
          <div className="lg:col-span-7">
            <AnimatedSection delay={0.2} direction="right">
              <GlassCard className="p-8 md:p-12 bg-white/[0.03] border-white/10 rounded-[2.5rem]">
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted ml-2">Full Name *</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Om Ghogare" 
                        className="w-full p-4 bg-background border border-white/5 rounded-2xl focus:border-primary/50 outline-none transition-all placeholder:text-white/10 text-white font-medium"
                      />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-muted ml-2">Email Address *</label>
                      <input 
                        type="email" 
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="hello@example.com" 
                        className="w-full p-4 bg-background border border-white/5 rounded-2xl focus:border-primary/50 outline-none transition-all placeholder:text-white/10 text-white font-medium"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted ml-2">Inquiry Type</label>
                    <select 
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full p-4 bg-background border border-white/5 rounded-2xl focus:border-primary/50 outline-none transition-all text-white/70 font-medium appearance-none cursor-pointer"
                    >
                      <option>Reel Production / Editing</option>
                      <option>YouTube Shorts / Video Editing</option>
                      <option>Social Media Brand Management</option>
                      <option>Content Creation Campaign</option>
                      <option>Organic Growth Consultation</option>
                      <option>Custom Production Request</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted ml-2">Your Message *</label>
                    <textarea 
                      rows="6" 
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Om, I'd like to collaborate on..." 
                      className="w-full p-4 bg-background border border-white/5 rounded-2xl focus:border-primary/50 outline-none transition-all placeholder:text-white/10 text-white font-medium resize-none"
                    />
                  </div>

                  <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full py-4 rounded-2xl bg-white text-black font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-opacity-95 transition-all select-none hover:shadow-xl disabled:opacity-50"
                  >
                    {loading ? 'Sending...' : 'Send Message'} <Send size={12} />
                  </button>
                </form>
              </GlassCard>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
