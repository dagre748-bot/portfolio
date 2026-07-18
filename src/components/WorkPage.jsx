import React, { useState, useEffect } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Play, ExternalLink, Instagram, Youtube, Sparkles, Video, Film, Grid, List, ArrowLeft, Filter } from 'lucide-react';
import AnimatedSection from './ui/AnimatedSection';
import GlassCard from './ui/GlassCard';
import GradientText from './ui/GradientText';
import { isLocalVideo, resolveLocalVideo, getVideoThumbnailUrl } from '../lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';

// Resolves local-video:// URLs from IndexedDB to blob URLs
const LocalVideoPlayer = ({ localUrl, className }) => {
  const [blobUrl, setBlobUrl] = useState(null);
  useEffect(() => {
    let active = true;
    resolveLocalVideo(localUrl).then(url => { if (active) setBlobUrl(url); });
    return () => { active = false; };
  }, [localUrl]);
  if (!blobUrl) return (
    <div className={`${className} flex items-center justify-center`}>
      <div className="flex flex-col items-center gap-3 text-white/30">
        <div className="w-8 h-8 border-2 border-white/20 border-t-white/60 rounded-full animate-spin" />
        <span className="text-[10px] font-black uppercase tracking-widest">Loading...</span>
      </div>
    </div>
  );
  return <video src={blobUrl} controls playsInline preload="metadata" className={className}><source src={blobUrl} type="video/mp4" /></video>;
};

const WorkPage = () => {
  const { portfolioData } = usePortfolio();
  const { reels, projects } = portfolioData;
  const [activeTab, setActiveTab] = useState('reels');
  
  const reelCategories = [...new Set((reels || []).map(r => r.category).filter(Boolean))];
  const [filter, setFilter] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedReel, setSelectedReel] = useState(null);

  // Sync default filter to first category once reels load
  useEffect(() => {
    if (reelCategories.length > 0 && !filter) {
      setFilter(reelCategories[0]);
    }
  }, [reels]);

  const getEmbedUrl = (url, platform) => {
    if (!url) return '';
    if (url.includes('/embed/') || url.includes('/embed')) return url;
    if (platform === 'Instagram') {
      const match = url.match(/(?:reel|p)\/([^/?#&]+)/);
      if (match?.[1]) return `https://www.instagram.com/p/${match[1]}/embed/`;
    } else if (platform === 'YouTube') {
      const shortMatch = url.match(/shorts\/([^/?#&]+)/);
      if (shortMatch?.[1]) return `https://www.youtube.com/embed/${shortMatch[1]}?rel=0&mute=1&autoplay=1`;
      const watchMatch = url.match(/(?:v=|youtu\.be\/)([^/?#&]+)/);
      if (watchMatch?.[1]) return `https://www.youtube.com/embed/${watchMatch[1]}?rel=0&mute=1`;
    }
    return '';
  };

  const isDirectVideo = (url) => {
    if (!url) return false;
    const lower = url.toLowerCase();
    return lower.includes('.mp4') || lower.includes('.webm') || lower.includes('.mov') || lower.includes('supabase');
  };

  const filteredReels = (reels || []).filter(r => r.category === (filter || reelCategories[0]));

  const getPlatformIcon = (platform) => {
    if (platform === 'Instagram') return <Instagram size={12} className="text-pink-400" />;
    if (platform === 'YouTube') return <Youtube size={12} className="text-red-400" />;
    return <Video size={12} className="text-secondary" />;
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Banner */}
      <div className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-secondary/10 blur-[160px] rounded-full" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/10 blur-[160px] rounded-full" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:48px_48px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 text-xs font-bold text-secondary mb-8 uppercase tracking-widest">
              <Film size={14} /> Creative Portfolio
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-none">
              My <GradientText>Work</GradientText>
            </h1>
            <p className="text-muted text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              A curated collection of video reels, brand campaigns, and creative projects that tell stories and drive engagement.
            </p>
          </motion.div>

          {/* Tab Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center mt-12 gap-2"
          >
            {[
              { id: 'reels', label: 'Video Reels', icon: <Film size={15} /> },
              { id: 'projects', label: 'Projects', icon: <Grid size={15} /> },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setFilter('All'); }}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-black uppercase tracking-widest transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-secondary text-white shadow-lg shadow-secondary/25 scale-105'
                    : 'bg-white/5 text-muted hover:bg-white/10 hover:text-white border border-white/5'
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-32">

        {/* ══ REELS TAB ══ */}
        {activeTab === 'reels' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
            {/* Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
              <div className="flex flex-wrap gap-2">
                {reelCategories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 border ${
                      filter === cat
                        ? 'bg-secondary border-secondary text-white shadow-lg shadow-secondary/20'
                        : 'bg-white/5 border-white/10 text-muted hover:border-secondary/40 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 text-muted text-xs font-black uppercase tracking-widest">
                <span>{filteredReels.length} reels</span>
              </div>
            </div>

            {/* Reels Grid */}
            {filteredReels.length === 0 ? (
              <div className="text-center py-32 text-muted">
                <Film size={48} className="mx-auto mb-4 opacity-20" />
                <p className="font-black uppercase tracking-widest text-sm">No reels yet. Add them from the admin dashboard.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <AnimatePresence>
                  {filteredReels.map((reel, index) => {
                    const embedUrl = getEmbedUrl(reel.video_url, reel.platform);
                    const canEmbed = (reel.platform === 'Instagram' || reel.platform === 'YouTube') && embedUrl !== '';
                    const isLocal = isLocalVideo(reel.video_url);
                    const isDirect = isDirectVideo(reel.video_url);

                    return (
                      <motion.div
                        key={reel.id || index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.4, delay: index * 0.06 }}
                        layout
                      >
                        <GlassCard className="h-full flex flex-col overflow-hidden border-white/10 group hover:border-secondary/40 hover:shadow-xl hover:shadow-secondary/5 transition-all duration-500">
                          {/* Video Area — Portrait */}
                          <div className="relative aspect-[9/16] bg-black/60 overflow-hidden flex items-center justify-center border-b border-white/5">
                            {isLocal ? (
                              <LocalVideoPlayer localUrl={reel.video_url} className="w-full h-full object-cover absolute inset-0" />
                            ) : canEmbed ? (
                              <iframe
                                src={embedUrl}
                                className="w-full h-full border-0 absolute inset-0"
                                allowFullScreen scrolling="no"
                                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                                title={reel.title}
                              />
                            ) : isDirect ? (
                              <video
                                src={getVideoThumbnailUrl(reel.video_url)} controls playsInline preload="metadata"
                                poster={reel.thumbnail_url || undefined}
                                className="w-full h-full object-cover absolute inset-0"
                              >
                                <source src={getVideoThumbnailUrl(reel.video_url)} type="video/mp4" />
                              </video>
                            ) : (
                              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                                {reel.thumbnail_url
                                  ? <img src={reel.thumbnail_url} alt={reel.title} className="w-full h-full object-cover absolute inset-0 opacity-60" />
                                  : null}
                                <div className="relative z-10 flex flex-col items-center gap-3 text-white/30">
                                  <Play size={36} className="opacity-40" />
                                  <span className="text-[9px] font-black uppercase tracking-widest">Preview Unavailable</span>
                                </div>
                              </div>
                            )}

                            {/* Platform badge */}
                            <div className="absolute top-3 left-3 z-20 flex items-center gap-1 px-2 py-1 rounded-full bg-black/70 border border-white/10 backdrop-blur-sm text-[9px] font-black uppercase tracking-wider text-white">
                              {getPlatformIcon(reel.platform)} {reel.platform}
                            </div>

                          </div>

                          {/* Info */}
                          <div className="p-5 flex flex-col flex-grow">
                            <span className="text-[9px] font-black uppercase tracking-widest text-secondary mb-1">{reel.category}</span>
                            <h3 className="text-base font-black text-foreground leading-tight mb-2 group-hover:text-secondary transition-colors">{reel.title}</h3>
                            {reel.description && (
                              <p className="text-muted text-xs leading-relaxed flex-grow line-clamp-2">{reel.description}</p>
                            )}
                            <div className="mt-3 flex items-center gap-1.5">
                              <Sparkles size={10} className="text-green-400" />
                              <span className="text-[9px] font-black text-green-400 uppercase tracking-wider">Active Campaign</span>
                            </div>
                          </div>
                        </GlassCard>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </motion.div>
        )}

        {/* ══ PROJECTS TAB ══ */}
        {activeTab === 'projects' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
            {(!projects || projects.length === 0) ? (
              <div className="text-center py-32 text-muted">
                <Grid size={48} className="mx-auto mb-4 opacity-20" />
                <p className="font-black uppercase tracking-widest text-sm">No projects yet. Add them from the admin dashboard.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {(projects || []).map((project, index) => (
                  <motion.div
                    key={project.id || index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                  >
                    <GlassCard className="h-full flex flex-col overflow-hidden border-white/10 group hover:border-primary/40 hover:shadow-xl transition-all duration-500">
                      <div className={`h-52 bg-gradient-to-br ${project.color || 'from-primary/20 to-secondary/20'} flex items-center justify-center relative overflow-hidden`}>
                        <div className="absolute inset-0 opacity-20" style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"}} />
                        <div className="text-5xl relative z-10 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                          {project.icon || '🎬'}
                        </div>
                        <div className="absolute top-4 right-4 z-10">
                          <span className="px-2 py-1 rounded-full bg-black/40 border border-white/10 text-[9px] font-black uppercase tracking-widest text-white backdrop-blur-sm">
                            {project.status || 'Live'}
                          </span>
                        </div>
                      </div>

                      <div className="p-6 flex flex-col flex-grow">
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {(project.tags || []).slice(0, 3).map((tag, i) => (
                            <span key={i} className="px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[9px] font-black text-primary uppercase tracking-wider">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <h3 className="text-lg font-black text-foreground mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                        <p className="text-muted text-sm leading-relaxed flex-grow">{project.description}</p>

                        <div className="pt-4 mt-4 border-t border-white/5 flex items-center gap-3">
                          {project.demo_url && (
                            <a href={project.demo_url} target="_blank" rel="noreferrer"
                              className="flex-1 py-2 rounded-xl bg-primary/10 border border-primary/20 text-primary text-xs font-black uppercase tracking-widest text-center hover:bg-primary/20 transition-all">
                              Live Demo
                            </a>
                          )}
                          {project.github_url && (
                            <a href={project.github_url} target="_blank" rel="noreferrer"
                              className="flex-1 py-2 rounded-xl bg-white/5 border border-white/10 text-muted text-xs font-black uppercase tracking-widest text-center hover:text-white hover:bg-white/10 transition-all">
                              GitHub
                            </a>
                          )}
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default WorkPage;
