import React, { useState, useEffect, useRef } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Play, ExternalLink, Instagram, Youtube, Sparkles, Video } from 'lucide-react';
import AnimatedSection from './ui/AnimatedSection';
import GlassCard from './ui/GlassCard';
import GradientText from './ui/GradientText';
import { isLocalVideo, resolveLocalVideo, getVideoThumbnailUrl } from '../lib/supabase';

// Resolves local-video:// URLs from IndexedDB to blob URLs
const LocalVideoPlayer = ({ localUrl, className, ...props }) => {
  const [blobUrl, setBlobUrl] = useState(null);
  useEffect(() => {
    let active = true;
    resolveLocalVideo(localUrl).then(url => { if (active) setBlobUrl(url); });
    return () => { active = false; };
  }, [localUrl]);
  if (!blobUrl) return <div className={className + ' flex items-center justify-center text-white/20 text-xs'}>Loading local video...</div>;
  return <video src={blobUrl} controls playsInline preload="metadata" className={className} {...props}><source src={blobUrl} type="video/mp4" /></video>;
};

const ReelsShowcase = () => {
  const { portfolioData } = usePortfolio();
  const { reels } = portfolioData;
  const categories = [...new Set(reels ? reels.map(r => r.category).filter(Boolean) : [])];
  const [filter, setFilter] = useState('');

  useEffect(() => {
    if (categories.length > 0 && !filter) {
      setFilter(categories[0]);
    }
  }, [reels, categories]);

  // Convert raw URLs to embed URLs for iFrames
  const getEmbedUrl = (url, platform) => {
    if (!url) return '';
    
    // Check if it's already an embed URL
    if (url.includes('/embed/') || url.includes('/embed')) {
      return url;
    }

    if (platform === 'Instagram') {
      const match = url.match(/(?:reel|p)\/([^/?#&]+)/);
      if (match && match[1]) {
        return `https://www.instagram.com/p/${match[1]}/embed/`;
      }
    } else if (platform === 'YouTube') {
      const shortMatch = url.match(/shorts\/([^/?#&]+)/);
      if (shortMatch && shortMatch[1]) {
        return `https://www.youtube.com/embed/${shortMatch[1]}?rel=0&mute=1`;
      }
      const watchMatch = url.match(/(?:v=|\/)([^/?#&]{11})/);
      if (watchMatch && watchMatch[1]) {
        return `https://www.youtube.com/embed/${watchMatch[1]}?rel=0&mute=1`;
      }
    }
    return '';
  };

  // Check if URL is a direct video file (mp4, webm, mov, etc.)
  const isDirectVideo = (url) => {
    if (!url) return false;
    const lower = url.toLowerCase();
    return (
      lower.includes('.mp4') ||
      lower.includes('.webm') ||
      lower.includes('.mov') ||
      lower.includes('.avi') ||
      lower.includes('supabase') || // Supabase storage URL
      lower.includes('/storage/v1/object/') // Supabase storage path
    );
  };

  const isEmbeddable = (url, platform) => {
    return (platform === 'Instagram' || platform === 'YouTube') && getEmbedUrl(url, platform) !== '';
  };
  
  const filteredReels = (reels || []).filter(r => r.category === (filter || categories[0]));

  if (!reels || reels.length === 0) return null;

  return (
    <section id="reels" className="py-32 bg-background/50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-secondary/5 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] right-[-10%] w-[450px] h-[450px] bg-secondary/15 blur-[130px] rounded-full" />
        <div className="absolute bottom-[10%] left-[-15%] w-[400px] h-[400px] bg-primary/10 blur-[130px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <AnimatedSection className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary mb-6 uppercase tracking-wider">
            <Video size={14} /> Creative Production
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6">
            Featured <GradientText>Video Reels</GradientText>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto leading-relaxed">
            High-engagement short-form video campaigns, editing workflows, and viral content strategies.
          </p>
        </AnimatedSection>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 border ${
                filter === cat 
                  ? 'bg-secondary border-secondary text-white shadow-lg shadow-secondary/20 scale-105' 
                  : 'bg-white/5 border-white/10 text-muted hover:border-white/20 hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {filteredReels.map((reel, index) => {
            const embedUrl = getEmbedUrl(reel.video_url, reel.platform);
            const canEmbed = isEmbeddable(reel.video_url, reel.platform);

            return (
              <AnimatedSection
                key={index}
                delay={index * 0.15}
                className="w-full max-w-[340px]"
              >
                <GlassCard className="h-full flex flex-col overflow-hidden border-white/10 group hover:border-secondary/30 transition-all duration-500">
                  {/* Video Area (Portrait Mobile Aspect) */}
                  <div className="relative aspect-[9/16] bg-black/40 overflow-hidden flex items-center justify-center border-b border-white/5">
                    
                    {isLocalVideo(reel.video_url) ? (
                      <LocalVideoPlayer
                        localUrl={reel.video_url}
                        className="w-full h-full object-cover absolute inset-0"
                      />
                    ) : canEmbed ? (
                      <iframe 
                        src={embedUrl}
                        className="w-full h-full border-0 absolute inset-0"
                        allowFullScreen
                        scrolling="no"
                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        title={reel.title}
                      />
                    ) : isDirectVideo(reel.video_url) ? (
                      <video 
                        src={getVideoThumbnailUrl(reel.video_url)}
                        controls
                        playsInline
                        loop
                        preload="metadata"
                        poster={reel.thumbnail_url || undefined}
                        className="w-full h-full object-cover absolute inset-0"
                        style={{ background: '#000' }}
                      >
                        <source src={getVideoThumbnailUrl(reel.video_url)} type="video/mp4" />
                      </video>
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/20">
                        <Play size={40} className="opacity-30" />
                        <span className="text-[10px] font-black uppercase tracking-widest">Preview Unavailable</span>
                      </div>
                    )}
                    
                    {/* Platform Badge */}
                    <div className="absolute top-4 left-4 z-20 px-2.5 py-1 rounded-full bg-black/60 border border-white/10 backdrop-blur-md flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-white select-none">
                      {reel.platform === 'Instagram' && <Instagram size={10} className="text-pink-500" />}
                      {reel.platform === 'YouTube' && <Youtube size={10} className="text-red-500" />}
                      {reel.platform !== 'Instagram' && reel.platform !== 'YouTube' && <Video size={10} className="text-secondary" />}
                      {reel.platform}
                    </div>
                  </div>

                  {/* Text Details */}
                  <div className="p-6 flex flex-col flex-grow bg-white/[0.01]">
                    <span className="text-[9px] font-black uppercase tracking-widest text-secondary mb-1">
                      {reel.category}
                    </span>
                    <h3 className="text-lg font-black text-foreground group-hover:text-secondary transition-colors mb-2 leading-tight">
                      {reel.title}
                    </h3>
                    <p className="text-muted text-xs leading-relaxed flex-grow">
                      {reel.description}
                    </p>

                    <div className="pt-4 border-t border-white/5 mt-4 flex justify-between items-center">
                      <span className="text-[9px] font-black text-green-400 uppercase tracking-wider flex items-center gap-1 bg-green-400/5 px-2 py-1 rounded border border-green-400/10">
                        <Sparkles size={10} /> Active Campaign
                      </span>
                      
                      <a 
                        href={reel.video_url}
                        target="_blank" 
                        rel="noreferrer"
                        className="text-muted hover:text-white transition-colors flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest"
                      >
                        Source <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                </GlassCard>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ReelsShowcase;
