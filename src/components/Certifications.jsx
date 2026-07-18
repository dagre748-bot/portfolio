import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, ShieldCheck, Star, Sparkles } from 'lucide-react';
import AnimatedSection from './ui/AnimatedSection';
import GlassCard from './ui/GlassCard';
import { cn } from '../lib/utils';
import GradientText from './ui/GradientText';
import { usePortfolio } from '../context/PortfolioContext';

const Certifications = () => {
  const { portfolioData, renderIcon } = usePortfolio();
  const { certifications } = portfolioData;

  const getCertIconColor = (iconName) => {
    switch (iconName) {
      case 'Award': return 'text-secondary';
      case 'Star': return 'text-primary';
      case 'ShieldCheck': return 'text-accent';
      default: return 'text-primary';
    }
  };

  return (
    <section id="certifications" className="py-32 bg-background/50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_left,rgba(99,102,241,0.05),transparent_50%)]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <AnimatedSection className="text-center mb-20 text-center">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-xs font-bold text-accent mb-6 uppercase tracking-wider">
            <Award size={14} /> Achievements
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6">
            Certifications & <GradientText>Honors</GradientText>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto leading-relaxed">
            Validation of my commitment to continuous learning and technical excellence.
          </p>
        </AnimatedSection>
        
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <AnimatedSection
              key={index}
              delay={index * 0.1}
            >
              <GlassCard className="p-6 h-full flex items-start gap-6 hover:border-accent/30 hover:bg-white/[0.08] transition-all duration-500 group">
                <div className="p-4 bg-background rounded-2xl border border-white/5 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl">
                  {renderIcon(cert.icon, 24, getCertIconColor(cert.icon))}
                </div>
                <div className="flex-grow">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-accent bg-accent/10 px-2 py-0.5 rounded border border-accent/20">
                      {cert.badge}
                    </span>
                    <span className="text-[10px] font-bold text-muted/50">{cert.date}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1 group-hover:text-accent transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-muted text-sm font-medium mb-4">{cert.issuer}</p>
                  
                  <div className="flex items-center gap-2 text-[10px] font-black text-green-500/80 uppercase tracking-tighter">
                    <CheckCircle2 size={12} /> Verified Achievement
                  </div>
                </div>
              </GlassCard>
            </AnimatedSection>
          ))}
          
          {/* Custom Accomplishment Card */}
          <AnimatedSection delay={0.4}>
             <GlassCard className="p-6 h-full bg-gradient-to-br from-primary/10 to-transparent border-primary/20 flex flex-col justify-center items-center text-center group">
               <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-4 animate-bounce-slow">
                 <Sparkles size={24} />
               </div>
               <h3 className="text-xl font-black mb-2 italic">Always Improving</h3>
               <p className="text-muted text-sm"> Currently exploring Web3 protocols and Advanced AI Orchestration.</p>
             </GlassCard>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
