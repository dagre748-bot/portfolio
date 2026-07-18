import React from 'react';
import { motion } from 'framer-motion';
import { User, Video, Globe, Sparkles, CheckCircle2, Globe2, BookOpen, Heart, Award } from 'lucide-react';
import AnimatedSection from './ui/AnimatedSection';
import GradientText from './ui/GradientText';
import GlassCard from './ui/GlassCard';
import { usePortfolio } from '../context/PortfolioContext';
import omGhogareImg from '../assets/about_graphic.png';
import { isLocalVideo, resolveLocalVideo } from '../lib/supabase';

const PremiereIcon = () => (
  <div className="w-5 h-5 rounded-full bg-[#120024] border border-[#e262f6] flex items-center justify-center font-bold text-[9px] text-[#e262f6] select-none shrink-0 font-sans tracking-tight">Pr</div>
);

const PhotoshopIcon = () => (
  <div className="w-5 h-5 rounded-full bg-[#011936] border border-[#00a4e4] flex items-center justify-center font-bold text-[9px] text-[#00a4e4] select-none shrink-0 font-sans tracking-tight">Ps</div>
);

const LightroomIcon = () => (
  <div className="w-5 h-5 rounded-full bg-[#001e1d] border border-[#31c4b7] flex items-center justify-center font-bold text-[9px] text-[#31c4b7] select-none shrink-0 font-sans tracking-tight">Lr</div>
);

const CanvaIcon = () => (
  <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-[#00c2cb] to-[#7d2ae8] flex items-center justify-center font-black text-[9px] text-white select-none shrink-0">C</div>
);

const CapCutIcon = () => (
  <div className="w-5 h-5 rounded-full bg-white text-black flex items-center justify-center font-black text-[8px] select-none shrink-0">Cc</div>
);

const InstagramIcon = () => (
  <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 flex items-center justify-center text-white shrink-0">
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  </div>
);

const AboutPage = () => {
  const { portfolioData } = usePortfolio();
  const { name, about } = portfolioData.profile;

  const [videoBlobUrl, setVideoBlobUrl] = React.useState('');
  const bioVideoUrl = about?.video_url;

  console.log("AboutPage Biography Video URL:", bioVideoUrl);

  React.useEffect(() => {
    let active = true;
    if (bioVideoUrl && isLocalVideo(bioVideoUrl)) {
      console.log("Resolving local biography video (AboutPage):", bioVideoUrl);
      resolveLocalVideo(bioVideoUrl).then(url => {
        console.log("Resolved biography video blob URL (AboutPage):", url);
        if (active) setVideoBlobUrl(url);
      });
    } else {
      setVideoBlobUrl('');
    }
    return () => { active = false; };
  }, [bioVideoUrl]);



  const advantages = [
    'Creative and detail-oriented approach',
    'High-quality cinematic edits',
    'Trend-aware content strategies',
    'Fast turnaround time',
    'Professional communication',
    'Dedicated to delivering content that stands out'
  ];

  const tools = [
    { name: 'Adobe Premiere Pro', category: 'Editing', rating: 95, icon: <PremiereIcon /> },
    { name: 'CapCut Pro', category: 'Mobile / Fast edits', rating: 90, icon: <CapCutIcon /> },
    { name: 'Adobe Photoshop', category: 'Graphic Design', rating: 88, icon: <PhotoshopIcon /> },
    { name: 'Adobe Lightroom', category: 'Color Grading', rating: 85, icon: <LightroomIcon /> },
    { name: 'Canva', category: 'Design', rating: 80, icon: <CanvaIcon /> },
    { name: 'Instagram Professional Tools', category: 'Analytics', rating: 90, icon: <InstagramIcon /> }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Header */}
      <div className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-primary/15 blur-[160px] rounded-full animate-pulse" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-secondary/15 blur-[160px] rounded-full animate-pulse" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-none">
              About <GradientText>Me</GradientText>
            </h1>
            <p className="text-muted text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              I edit videos, design visuals, and craft strategies that grow brand audiences across the internet.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 pb-32 space-y-24">
        {/* Story Section */}
        <AnimatedSection className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Left: Bio Details */}
          <div className="lg:w-1/2 space-y-6">
            <h2 className="text-3xl md:text-4xl font-black leading-tight text-white">
              Hi, I'm <GradientText>{name}</GradientText>.
            </h2>
            
            <p className="text-muted text-base md:text-lg leading-relaxed">
              I’m a passionate Content Creator, Reel Editor, and Social Media Manager based in Pune, India. 
              I specialize in creating cinematic, engaging, and high-impact short-form content that helps brands build 
              their online presence and connect with their audience.
            </p>

            {/* Structured Achievement Callout */}
            <div className="mt-8 pt-6 space-y-2 border-t border-white/5">
              <span className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-1.5">
                🏆 Major Achievement
              </span>
              <h4 className="text-lg font-black text-white tracking-wide">Top 1 Content Creator @ JSPM University</h4>
              <p className="text-muted text-sm leading-relaxed">
                Recognized for my creative work, digital storytelling, and active content contributions, I was honored with the **Top 1 Content Creator** award at JSPM University, Pune.
              </p>
            </div>
            

          </div>

          {/* Right: Portrait Image Container */}
          <div className="lg:w-1/2 relative flex justify-center items-center">
            <motion.div 
              animate={{ 
                scale: [1, 1.04, 1],
                opacity: [0.4, 0.7, 0.4] 
              }}
              transition={{ 
                duration: 5, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-tr from-pink-500 via-purple-600 to-cyan-400 blur-2xl z-0 pointer-events-none max-w-[400px] mx-auto"
            />

            <div className="relative z-10 p-2 rounded-[2.5rem] bg-gradient-to-br from-white/10 to-white/5 border border-white/10 shadow-3xl w-full max-w-[400px] overflow-hidden group">
              <div className="relative aspect-square rounded-[2rem] overflow-hidden bg-black flex items-center justify-center">
                {bioVideoUrl ? (
                  (!isLocalVideo(bioVideoUrl) || videoBlobUrl) ? (
                    <video 
                      src={videoBlobUrl || bioVideoUrl} 
                      autoPlay 
                      loop 
                      muted 
                      playsInline 
                      className="w-full h-full object-cover filter brightness-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full bg-black flex items-center justify-center text-xs text-muted/50">
                      Loading video...
                    </div>
                  )
                ) : (
                  <img 
                    src={omGhogareImg} 
                    alt="Om Ghogare Biography Photo" 
                    className="w-full h-full object-cover filter brightness-[1.03]"
                  />
                )}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* My Mission Callout Banner */}
        <AnimatedSection>
          <div className="relative rounded-3xl p-8 md:p-12 overflow-hidden border border-border bg-gradient-to-r from-pink-500/10 via-purple-600/5 to-transparent">
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-pink-500 to-purple-600" />
            <span className="text-[9px] font-black tracking-widest uppercase text-pink-500">My Mission</span>
            <p className="text-xl md:text-3xl font-black text-foreground leading-relaxed tracking-tight max-w-4xl mt-4">
              "To help businesses, creators, and brands grow through impactful visual content that inspires, engages, and leaves a lasting impression."
            </p>
          </div>
        </AnimatedSection>

        {/* Why Work With Me & Tools Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Column 1: Why Work With Me */}
          <AnimatedSection className="space-y-8">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-secondary">Advantages</span>
              <h3 className="text-3xl font-black text-white mt-1">Why Work With Me?</h3>
            </div>
            
            <ul className="space-y-4">
              {advantages.map((adv, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="text-secondary shrink-0 mt-0.5" size={18} />
                  <span className="text-muted text-sm font-medium leading-normal">{adv}</span>
                </li>
              ))}
            </ul>
          </AnimatedSection>

          {/* Column 2: Tools I Use */}
          <AnimatedSection className="space-y-8">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-secondary">Tech Stack</span>
              <h3 className="text-3xl font-black text-white mt-1">Tools I Use</h3>
            </div>

            <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 shadow-2xl backdrop-blur-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {tools.map((tool, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.01] border border-white/5 hover:bg-white/[0.03] hover:border-white/10 hover:shadow-lg transition-all select-none group/tool">
                    <div className="scale-100 group-hover/tool:scale-110 transition-transform">
                      {tool.icon}
                    </div>
                    <span className="font-bold text-white text-xs sm:text-sm tracking-tight">{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Platforms I Manage & Grow */}
        <AnimatedSection className="space-y-12 pt-6">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[10px] font-black uppercase tracking-widest text-secondary">Channels</span>
            <h3 className="text-3xl md:text-5xl font-black text-white">Platforms I Manage</h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* Instagram */}
            <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/5 hover:border-pink-500/30 hover:bg-white/[0.02] transition-all flex flex-col items-center text-center group">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </div>
              <h4 className="font-bold text-white text-base">Instagram</h4>
              <span className="text-[10px] text-muted mt-1 uppercase tracking-widest">Reels & Growth</span>
            </div>

            {/* YouTube */}
            <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/5 hover:border-red-500/30 hover:bg-white/[0.02] transition-all flex flex-col items-center text-center group">
              <div className="w-14 h-14 rounded-2xl bg-red-600 flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                </svg>
              </div>
              <h4 className="font-bold text-white text-base">YouTube</h4>
              <span className="text-[10px] text-muted mt-1 uppercase tracking-widest">Shorts & Videos</span>
            </div>

            {/* LinkedIn */}
            <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/5 hover:border-blue-500/30 hover:bg-white/[0.02] transition-all flex flex-col items-center text-center group">
              <div className="w-14 h-14 rounded-2xl bg-[#0077b5] flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </div>
              <h4 className="font-bold text-white text-base">LinkedIn</h4>
              <span className="text-[10px] text-muted mt-1 uppercase tracking-widest">Branding & B2B</span>
            </div>

            {/* Facebook */}
            <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/5 hover:border-blue-500/30 hover:bg-white/[0.02] transition-all flex flex-col items-center text-center group">
              <div className="w-14 h-14 rounded-2xl bg-[#1877f2] flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </div>
              <h4 className="font-bold text-white text-base">Facebook</h4>
              <span className="text-[10px] text-muted mt-1 uppercase tracking-widest">Reels & Pages</span>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
};

export default AboutPage;
