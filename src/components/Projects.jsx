import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Code2, Bot, ShieldCheck, Sparkles, Layout, Database, Globe, FileJson, Home, Film } from 'lucide-react';
import AnimatedSection from './ui/AnimatedSection';
import GlassCard from './ui/GlassCard';
import GradientText from './ui/GradientText';
import { usePortfolio } from '../context/PortfolioContext';

const Projects = () => {
  const { portfolioData, renderIcon } = usePortfolio();
  const { projects } = portfolioData;
  const [filter, setFilter] = useState('All');

  const getProjectIconColor = (iconName) => {
    switch (iconName) {
      case 'Bot': return 'text-secondary';
      case 'ShieldCheck': return 'text-primary';
      case 'Sparkles': return 'text-accent';
      case 'FileJson': return 'text-emerald-400';
      case 'Home': return 'text-orange-400';
      default: return 'text-primary';
    }
  };

  const categories = ['All', ...new Set(projects.map(p => p.category))];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-32 relative overflow-hidden bg-background">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,rgba(99,102,241,0.1),transparent_60%)]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <AnimatedSection className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-xs font-bold text-secondary mb-6 uppercase tracking-wider">
            <Layout size={14} /> Portfolio
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6">
            Featured <GradientText>Innovations</GradientText>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto leading-relaxed">
            A collection of production-ready systems integrating AI, Blockchain, and modern Full-Stack architectures.
          </p>
        </AnimatedSection>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 border ${
                filter === cat 
                  ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20 scale-105' 
                  : 'bg-white/5 border-white/10 text-muted hover:border-white/20 hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                <GlassCard className="h-full flex flex-col overflow-hidden group">
                  {/* Project Preview Area */}
                  <div className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}>
                    <div className="absolute inset-0 opacity-30" style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"}} />
                    <div className="p-6 bg-background rounded-3xl shadow-2xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 relative z-10">
                      {renderIcon(project.icon, 32, getProjectIconColor(project.icon))}
                    </div>
                    <div className="absolute top-4 right-4 flex gap-2">
                       <a href={project.github} className="p-2 glass rounded-full hover:bg-white/20 transition-colors">
                        <Github size={16} />
                      </a>
                      <a href={project.link} className="p-2 glass rounded-full hover:bg-white/20 transition-colors">
                        <ExternalLink size={16} />
                      </a>
                    </div>
                  </div>
                  
                  <div className="p-8 flex flex-col flex-grow">
                    <div className="mb-4">
                      <div className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-1">
                        {project.category}
                      </div>
                      <h3 className="text-2xl font-black text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    
                    <p className="text-muted text-sm leading-relaxed mb-6 flex-grow">
                      {project.description}
                    </p>
                    
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-[10px] font-bold text-green-400 bg-green-400/5 px-3 py-1.5 rounded-lg border border-green-400/10 w-fit">
                        <Sparkles size={12} /> {project.impact}
                      </div>
                      
                      <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                        {project.tags.slice(0, 4).map((tag) => (
                          <span key={tag} className="text-[9px] font-black uppercase tracking-tighter px-2 py-0.5 bg-white/5 rounded border border-white/5 text-muted/60">
                            {tag}
                          </span>
                        ))}
                        {project.tags.length > 4 && (
                          <span className="text-[9px] font-black text-primary">+{project.tags.length - 4} More</span>
                        )}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        <AnimatedSection delay={0.4} className="mt-20 text-center">
           <div className="inline-block p-1 rounded-full bg-gradient-to-r from-primary via-secondary to-accent">
             <div className="px-8 py-4 rounded-full bg-background hover:bg-transparent transition-colors duration-300">
               <a href="https://github.com/yadnesh-thorat" target="_blank" rel="noreferrer" className="flex items-center gap-3 font-bold text-foreground uppercase tracking-widest text-xs">
                 <Github size={18} /> View Entire Portfolio on GitHub
               </a>
             </div>
           </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Projects;
