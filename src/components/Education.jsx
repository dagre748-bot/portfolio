import React from 'react';
import { GraduationCap, Award, BookOpen } from 'lucide-react';
import AnimatedSection from './ui/AnimatedSection';
import { cn } from '../lib/utils';
import GlassCard from './ui/GlassCard';
import GradientText from './ui/GradientText';
import { usePortfolio } from '../context/PortfolioContext';

const Education = () => {
  const { portfolioData, renderIcon } = usePortfolio();
  const { education } = portfolioData;

  const getEduIconColor = (iconName) => {
    switch (iconName) {
      case 'GraduationCap': return 'text-secondary';
      case 'BookOpen': return 'text-primary';
      case 'Award': return 'text-accent';
      default: return 'text-primary';
    }
  };

  return (
    <section id="education" className="py-24 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <AnimatedSection className="mb-16">
          <h2 className="text-3xl font-black mb-4 uppercase tracking-tighter">
            Academic <GradientText>Backbone</GradientText>
          </h2>
          <div className="h-1 w-20 bg-primary/50" />
        </AnimatedSection>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {education.map((edu, index) => (
            <AnimatedSection
              key={index}
              delay={index * 0.1}
            >
              <GlassCard className="p-8 h-full flex flex-col justify-between hover:border-white/20 transition-all group">
                <div>
                   <div className="w-12 h-12 rounded-xl bg-background border border-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    {renderIcon(edu.icon, 24, getEduIconColor(edu.icon))}
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors leading-tight">{edu.degree}</h3>
                  <p className="text-muted text-xs font-medium mb-8 leading-relaxed italic">{edu.institution}</p>
                </div>
                
                <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-widest text-muted/50">{edu.period}</span>
                  <span className="text-sm font-black text-white px-3 py-1 bg-white/5 rounded-lg border border-white/10">{edu.score}</span>
                </div>
              </GlassCard>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
