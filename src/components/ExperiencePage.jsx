import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2, Award, GraduationCap, Compass, Layers, Sliders, Star } from 'lucide-react';
import AnimatedSection from './ui/AnimatedSection';
import GlassCard from './ui/GlassCard';
import GradientText from './ui/GradientText';
import { usePortfolio } from '../context/PortfolioContext';

const ExperiencePage = () => {
  const { portfolioData } = usePortfolio();
  const { education, certifications } = portfolioData;

  const expertise = [
    'Cinematic Reel Production',
    'Brand Storytelling',
    'Commercial Videography',
    'Professional Video Editing',
    'Social Media Content Strategy',
    'Creative Direction',
    'Photography & Visual Branding'
  ];

  const tools = [
    'Adobe Premiere Pro',
    'CapCut',
    'Lightroom',
    'Canva',
    'Meta Business Suite'
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Header */}
      <div className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-secondary/10 blur-[160px] rounded-full animate-pulse" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/10 blur-[160px] rounded-full animate-pulse" />
        </div>

        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-xs font-black uppercase tracking-widest text-primary"
          >
            <Briefcase size={13} /> 2025 – Present
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-black leading-tight text-white tracking-tight"
          >
            Crafting <GradientText>Cinematic Visual Experiences</GradientText>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted text-lg md:text-xl leading-relaxed max-w-3xl mx-auto"
          >
            Through premium videography, creative editing, and strategic social media content, I help brands communicate their story with impactful, high-quality visuals.
          </motion.p>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="max-w-5xl mx-auto px-6 pb-32 space-y-16">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Expertise list */}
          <div className="md:col-span-5">
            <AnimatedSection className="h-full">
              <GlassCard className="p-8 h-full border-white/5 flex flex-col justify-between hover:border-primary/30 transition-all duration-300">
                <div>
                  <div className="flex items-center gap-2 mb-6">
                    <Compass size={16} className="text-primary animate-spin-slow" />
                    <h3 className="text-lg font-black uppercase tracking-widest text-white">Expertise</h3>
                  </div>
                  <ul className="space-y-4">
                    {expertise.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <CheckCircle2 className="text-primary shrink-0" size={16} />
                        <span className="text-white/80 text-sm font-semibold tracking-wide">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </GlassCard>
            </AnimatedSection>
          </div>

          {/* Right Column: Creative Services & Approach */}
          <div className="md:col-span-7 space-y-8">
            {/* Creative Services */}
            <AnimatedSection>
              <GlassCard className="p-8 border-white/5 hover:border-secondary/30 transition-all duration-300">
                <div className="flex items-center gap-2 mb-4">
                  <Layers size={16} className="text-secondary" />
                  <h3 className="text-lg font-black uppercase tracking-widest text-white">Creative Services</h3>
                </div>
                <p className="text-muted text-sm leading-relaxed">
                  Delivering visually compelling content tailored for businesses, healthcare brands, cafés, restaurants, fashion labels, real estate, and personal brands. Every project is approached with a focus on creativity, precision, and brand identity.
                </p>
              </GlassCard>
            </AnimatedSection>

            {/* Approach */}
            <AnimatedSection>
              <GlassCard className="p-8 border-white/5 hover:border-accent/30 transition-all duration-300">
                <div className="flex items-center gap-2 mb-4">
                  <Sliders size={16} className="text-accent" />
                  <h3 className="text-lg font-black uppercase tracking-widest text-white">Approach</h3>
                </div>
                <p className="text-muted text-sm leading-relaxed">
                  Every frame is created with intention—combining cinematic composition, seamless editing, and modern storytelling to produce content that captures attention, builds trust, and leaves a lasting impression.
                </p>
              </GlassCard>
            </AnimatedSection>
          </div>
        </div>

        {/* Tools & Workflow Section */}
        <AnimatedSection>
          <GlassCard className="p-8 border-white/5 text-center space-y-6">
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white/40">Tools & Workflow</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {tools.map((tool, idx) => (
                <span 
                  key={idx} 
                  className="px-4 py-2 rounded-xl bg-white/[0.02] border border-white/5 text-xs font-bold text-white/95 hover:border-primary/40 hover:bg-white/[0.04] transition-all select-none"
                >
                  {tool}
                </span>
              ))}
            </div>
          </GlassCard>
        </AnimatedSection>

        {/* Professional Statement Callout */}
        <AnimatedSection>
          <div className="relative rounded-3xl p-8 md:p-12 overflow-hidden border border-border bg-gradient-to-r from-primary/10 via-secondary/5 to-transparent text-center">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-primary to-secondary" />
            <span className="text-[9px] font-black tracking-widest uppercase text-secondary">Professional Statement</span>
            <p className="text-lg md:text-2xl font-black text-foreground leading-relaxed tracking-tight max-w-3xl mx-auto mt-4">
              "Transforming ideas into cinematic stories through creative visuals, premium editing, and purposeful storytelling."
            </p>
          </div>
        </AnimatedSection>

        {/* Optional Academic Backbone/Certifications */}
        {((education && education.length > 0) || (certifications && certifications.length > 0)) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12 border-t border-white/5">
            {/* Education */}
            {education && education.length > 0 && (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-secondary/10 text-secondary"><GraduationCap size={18} /></div>
                  <h3 className="text-xl font-black text-white">Education</h3>
                </div>
                <div className="space-y-4">
                  {education.map((edu, idx) => (
                    <GlassCard key={idx} className="p-6 space-y-1 border-white/5">
                      <div className="text-[10px] font-black text-secondary uppercase tracking-widest">{edu.period}</div>
                      <h4 className="text-base font-bold text-white">{edu.degree || edu.field}</h4>
                      <p className="text-muted text-xs">{edu.school || edu.institution}</p>
                    </GlassCard>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {certifications && certifications.length > 0 && (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-primary/10 text-primary"><Award size={18} /></div>
                  <h3 className="text-xl font-black text-white">Certifications</h3>
                </div>
                <div className="space-y-4">
                  {certifications.map((cert, idx) => (
                    <GlassCard key={idx} className="p-6 space-y-1 border-white/5">
                      <div className="text-[10px] font-black text-primary uppercase tracking-widest">{cert.date || cert.year}</div>
                      <h4 className="text-base font-bold text-white">{cert.title || cert.name}</h4>
                      <p className="text-muted text-xs">{cert.issuer || cert.authority}</p>
                    </GlassCard>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default ExperiencePage;
