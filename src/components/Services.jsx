import React from 'react';
import { motion } from 'framer-motion';
import { Film, Video, Sparkles, Camera, Smartphone, Sliders } from 'lucide-react';
import AnimatedSection from './ui/AnimatedSection';
import { cn } from '../lib/utils';

const ServiceCard = ({ svc }) => {
  const [rotateX, setRotateX] = React.useState(0);
  const [rotateY, setRotateY] = React.useState(0);
  const [isHovered, setIsHovered] = React.useState(false);

  const handleMouseMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    el.style.setProperty('--x', `${x}px`);
    el.style.setProperty('--y', `${y}px`);

    const rx = -(y - rect.height / 2) / 12;
    const ry = (x - rect.width / 2) / 12;
    setRotateX(rx);
    setRotateY(ry);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  const renderAnimatedIcon = (iconName) => {
    const iconProps = {
      size: 26,
      className: "transition-colors duration-300"
    };

    switch (iconName) {
      case 'Film':
        return (
          <motion.div
            animate={isHovered ? { rotate: [0, -15, 15, -10, 10, 0] } : {}}
            transition={{ duration: 0.6 }}
            className="text-pink-500"
          >
            <Film {...iconProps} />
          </motion.div>
        );
      case 'Video':
        return (
          <motion.div
            animate={isHovered ? { scale: [1, 1.15, 1], y: [0, -4, 0] } : {}}
            transition={{ duration: 0.5 }}
            className="text-purple-500"
          >
            <Video {...iconProps} />
          </motion.div>
        );
      case 'Sparkles':
        return (
          <motion.div
            animate={isHovered ? { rotate: 180, scale: 1.2 } : { rotate: 0, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="text-cyan-500"
          >
            <Sparkles {...iconProps} />
          </motion.div>
        );
      case 'Camera':
        return (
          <motion.div
            animate={isHovered ? { scale: 1.1, rotate: [0, -5, 5, 0] } : {}}
            transition={{ duration: 0.4 }}
            className="text-rose-500"
          >
            <Camera {...iconProps} />
          </motion.div>
        );
      case 'Smartphone':
        return (
          <motion.div
            animate={isHovered ? { y: [0, -6, 0] } : {}}
            transition={{ duration: 0.5, repeat: isHovered ? Infinity : 0, repeatType: "reverse" }}
            className="text-blue-500"
          >
            <Smartphone {...iconProps} />
          </motion.div>
        );
      case 'Sliders':
        return (
          <motion.div
            animate={isHovered ? { x: [0, 4, -4, 0] } : {}}
            transition={{ duration: 0.6 }}
            className="text-emerald-500"
          >
            <Sliders {...iconProps} />
          </motion.div>
        );
      default:
        return <Sparkles {...iconProps} />;
    }
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
      style={{
        transformStyle: "preserve-3d",
        perspective: 1000
      }}
      animate={{
        rotateX,
        rotateY,
        scale: isHovered ? 1.02 : 1
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={cn(
        "p-[1px] rounded-3xl bg-white/5 transition-all duration-300 group shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]",
        svc.borderHover
      )}
    >
      <div 
        className="bg-[#0c0f1d]/95 backdrop-blur-xl rounded-[23px] p-8 h-full flex flex-col items-start transition-all duration-300 relative overflow-hidden keep-white"
        style={{ transform: "translateZ(20px)" }}
      >
        {/* Theme-Specific Unique Visual Background Layers */}
        
        {/* Pink Film Reels Visual - vertical film strip edge */}
        {svc.theme === 'pink' && (
          <div className="absolute right-4 top-0 bottom-0 w-3 flex flex-col justify-around opacity-5 group-hover:opacity-[0.15] transition-opacity pointer-events-none select-none">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="w-2 h-1.5 rounded-sm border border-white" />
            ))}
          </div>
        )}

        {/* Purple Editing Visual - timeline tick-marks at bottom */}
        {svc.theme === 'purple' && (
          <div className="absolute bottom-2 left-6 right-6 h-2.5 flex justify-between items-end opacity-10 group-hover:opacity-40 transition-opacity pointer-events-none select-none">
            {[...Array(12)].map((_, i) => (
              <div key={i} className={cn("w-[2px] bg-purple-500 rounded-t", i % 4 === 0 ? "h-2.5" : "h-1.5")} />
            ))}
          </div>
        )}

        {/* Cyan Brand Visual - glowing corner tag */}
        {svc.theme === 'cyan' && (
          <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-cyan-500/20 to-transparent rounded-bl-2xl opacity-40 group-hover:from-cyan-500/40 transition-colors pointer-events-none select-none" />
        )}

        {/* Gold Product Visual - lens flash shimmer sweep */}
        {svc.theme === 'gold' && (
          <motion.div 
            animate={isHovered ? { x: ['-100%', '200%'] } : { x: '-100%' }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 pointer-events-none select-none"
          />
        )}

        {/* Blue Planning Visual - calendar grid dots */}
        {svc.theme === 'blue' && (
          <div className="absolute right-5 bottom-5 w-12 h-12 bg-[radial-gradient(#3b82f6_1.5px,transparent_1.5px)] [background-size:6px_6px] opacity-10 group-hover:opacity-30 transition-opacity pointer-events-none select-none" />
        )}

        {/* Emerald Management Visual - animating chart columns */}
        {svc.theme === 'emerald' && (
          <div className="absolute right-6 bottom-6 flex gap-1 items-end h-7 opacity-10 group-hover:opacity-35 transition-opacity pointer-events-none select-none">
            <motion.div animate={isHovered ? { height: [10, 22, 10] } : { height: 10 }} transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }} className="w-1.5 bg-emerald-500 rounded-t" />
            <motion.div animate={isHovered ? { height: [16, 6, 16] } : { height: 16 }} transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }} className="w-1.5 bg-emerald-500 rounded-t" />
            <motion.div animate={isHovered ? { height: [6, 18, 6] } : { height: 6 }} transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }} className="w-1.5 bg-emerald-500 rounded-t" />
          </div>
        )}

        {/* Cursor-Following Thematic Radial Glow */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10"
          style={{
            background: `radial-gradient(280px circle at var(--x, 50%) var(--y, 50%), ${svc.glow}, transparent 80%)`
          }}
        />
        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors">
          {renderAnimatedIcon(svc.iconName)}
        </div>
        <h4 className="text-xl font-bold text-white mb-3" style={{ transform: "translateZ(30px)" }}>{svc.title}</h4>
        <p className="text-muted text-xs leading-relaxed text-left" style={{ transform: "translateZ(25px)" }}>{svc.desc}</p>
      </div>
    </motion.div>
  );
};

const Services = () => {
  const services = [
    { 
      title: 'Reel Creation', 
      desc: 'Create cinematic, scroll-stopping Instagram Reels and short-form videos designed to capture attention, increase engagement, and elevate your brand’s digital presence.', 
      iconName: 'Film',
      theme: 'pink',
      borderHover: 'hover:bg-gradient-to-r hover:from-pink-500 hover:to-rose-600',
      glow: 'rgba(236, 72, 153, 0.12)'
    },
    { 
      title: 'Content Creation', 
      desc: 'From concept development to final production, I create high-quality visual content tailored for businesses, personal brands, events, and social media platforms.', 
      iconName: 'Sparkles',
      theme: 'purple',
      borderHover: 'hover:bg-gradient-to-r hover:from-purple-500 hover:to-indigo-600',
      glow: 'rgba(168, 85, 247, 0.12)'
    },
    { 
      title: 'Professional Video Editing', 
      desc: 'Transform raw footage into polished, story-driven videos with seamless transitions, cinematic color grading, sound design, motion graphics, and premium post-production.', 
      iconName: 'Video',
      theme: 'cyan',
      borderHover: 'hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600',
      glow: 'rgba(6, 182, 212, 0.12)'
    },
    { 
      title: 'Social Media Account Management', 
      desc: 'Manage your social media presence with strategic content planning, posting schedules, profile optimization, audience engagement, and performance-driven content strategies.', 
      iconName: 'Smartphone',
      theme: 'blue',
      borderHover: 'hover:bg-gradient-to-r hover:from-blue-500 hover:to-indigo-600',
      glow: 'rgba(59, 130, 246, 0.12)'
    },
    { 
      title: 'Photography', 
      desc: 'Capture authentic moments and professional visuals for weddings, events, products, portraits, and brands with a creative and detail-oriented approach.', 
      iconName: 'Camera',
      theme: 'gold',
      borderHover: 'hover:bg-gradient-to-r hover:from-amber-500 hover:to-orange-600',
      glow: 'rgba(245, 158, 11, 0.12)'
    },
    { 
      title: 'Videography', 
      desc: 'Produce high-quality cinematic videos for weddings, corporate events, promotional campaigns, and commercial projects using professional filming techniques and creative storytelling.', 
      iconName: 'Sliders',
      theme: 'emerald',
      borderHover: 'hover:bg-gradient-to-r hover:from-emerald-500 hover:to-green-600',
      glow: 'rgba(16, 185, 129, 0.12)'
    }
  ];

  return (
    <section id="services" className="py-32 bg-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/4 right-0 w-1/4 h-1/4 bg-primary/5 blur-[120px] rounded-full pointer-events-none z-10" />
      <div className="absolute bottom-1/4 left-0 w-1/4 h-1/4 bg-secondary/5 blur-[120px] rounded-full pointer-events-none z-10" />
      
      <div className="max-w-7xl mx-auto px-6 space-y-16 relative z-20">
        <AnimatedSection className="space-y-4 text-center">
          <span className="text-[10px] font-black uppercase tracking-widest text-secondary">Services</span>
          <h3 className="text-3xl md:text-5xl font-black text-white">What I Do</h3>
          <p className="text-muted text-sm leading-relaxed max-w-2xl mx-auto">
            Cinematic editing, organic strategy, and premium visual solutions designed to scale your audience.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, idx) => (
              <ServiceCard key={idx} svc={svc} />
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Services;
