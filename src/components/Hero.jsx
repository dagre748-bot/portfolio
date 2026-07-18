import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Mail, Sparkles, ChevronDown, Camera, Mic, Film, Aperture, Sliders, Video, Clapperboard, Headphones, Smartphone } from 'lucide-react';
import { cn } from '../lib/utils';
import GradientText from './ui/GradientText';
import { usePortfolio } from '../context/PortfolioContext';
import omGhogareImg from '../assets/om_ghogare.jpg';
import VortexCanvas from './ui/VortexCanvas';

const BOKEH_PARTICLES = Array.from({ length: 25 }).map((_, i) => ({
  id: i,
  size: Math.random() * 6 + 2,
  left: Math.random() * 100,
  top: Math.random() * 100 + 50, // start lower in the screen
  duration: Math.random() * 15 + 15,
  delay: Math.random() * -20,
}));

const Hero = () => {
  const { portfolioData } = usePortfolio();
  const { name, title, bio_summary, about } = portfolioData.profile;
  const { tagline } = about || {};
  
  const nameParts = name.split(' ');
  const firstName = nameParts[0] || '';
  const lastName = nameParts.slice(1).join(' ') || '';


  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-background">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <VortexCanvas />
        {/* Cinematic Light Leaks */}
        <motion.div
          style={{ y: y1 }}
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -30, 20, 0],
            scale: [1, 1.15, 0.95, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-gradient-to-br from-pink-500/15 via-purple-500/20 to-transparent rounded-full blur-[140px]"
        />
        <motion.div
          style={{ y: y1 }}
          animate={{
            x: [0, -30, 40, 0],
            y: [0, 20, -30, 0],
            scale: [1, 0.95, 1.1, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[10%] left-[-10%] w-[600px] h-[600px] bg-gradient-to-tr from-cyan-500/15 via-blue-500/20 to-transparent rounded-full blur-[160px]"
        />
        <motion.div
          style={{ y: y1 }}
          animate={{
            x: [0, 30, -30, 0],
            y: [0, 20, -20, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[30%] left-[25%] w-[400px] h-[400px] bg-gradient-to-r from-amber-500/5 via-orange-500/10 to-transparent rounded-full blur-[110px]"
        />

        {/* Cinematic Lens Bokeh Particles / Dust Motes */}
        {BOKEH_PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-white/20 blur-[1px] pointer-events-none"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.left}%`,
              top: `${p.top}%`,
            }}
            animate={{
              y: ['0vh', '-100vh'],
              x: ['0vw', `${(p.id % 2 === 0 ? 1 : -1) * (Math.random() * 5 + 2)}vw`],
              opacity: [0, 0.35, 0.35, 0],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: 'linear',
              delay: p.delay,
            }}
          />
        ))}
        
        {/* Floating Creator Instruments with 3D Depth-of-field */}
        {/* Foreground Blurry Camera (Floating Close) */}
        <motion.div
          animate={{ y: [0, -30, 0], x: [0, 15, 0], rotate: [0, 15, -15, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[25%] left-[20%] text-primary/10 blur-[1px] hidden lg:block select-none scale-125"
        >
          <Camera size={110} strokeWidth={0.8} />
        </motion.div>

        {/* Floating Camera (Top Left Background) */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[15%] left-[8%] text-primary/20 drop-shadow-[0_0_15px_rgba(99,102,241,0.25)] hidden sm:block select-none"
        >
          <Camera size={80} strokeWidth={1} />
        </motion.div>

        {/* Floating Mic (Bottom Left) */}
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -15, 15, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[20%] left-[5%] text-secondary/20 drop-shadow-[0_0_15px_rgba(236,72,153,0.25)] hidden md:block select-none"
        >
          <Mic size={90} strokeWidth={0.8} />
        </motion.div>

        {/* Floating Clapperboard (Center Left Background) */}
        <motion.div
          animate={{ y: [0, -15, 0], x: [0, -10, 10, 0], rotate: [0, -8, 8, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute top-[40%] left-[12%] text-secondary/20 drop-shadow-[0_0_15px_rgba(236,72,153,0.25)] hidden md:block select-none"
        >
          <Clapperboard size={75} strokeWidth={1} />
        </motion.div>

        {/* Floating Aperture / Shutter (Top Right Background) */}
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, 360] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[12%] right-[8%] text-accent/20 drop-shadow-[0_0_15px_rgba(6,182,212,0.25)] hidden sm:block select-none"
        >
          <Aperture size={100} strokeWidth={0.8} />
        </motion.div>

        {/* Floating Smartphone (Top Center Background) */}
        <motion.div
          animate={{ y: [0, 20, 0], x: [0, 8, -8, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[18%] left-[45%] text-accent/15 hidden lg:block select-none"
        >
          <Smartphone size={55} strokeWidth={1} />
        </motion.div>

        {/* Floating Video Camera (Center Right Background) */}
        <motion.div
          animate={{ y: [0, 25, 0], x: [0, -15, 0], rotate: [0, 12, -12, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute top-[28%] right-[22%] text-accent/10 blur-[0.5px] hidden xl:block select-none scale-110"
        >
          <Video size={95} strokeWidth={0.6} />
        </motion.div>

        {/* Floating Film Reel (Bottom Right) */}
        <motion.div
          animate={{ y: [0, 30, 0], rotate: [0, -10, 10, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-[45%] right-[5%] text-primary/20 drop-shadow-[0_0_15px_rgba(99,102,241,0.25)] hidden lg:block select-none"
        >
          <Film size={85} strokeWidth={1} />
        </motion.div>

        {/* Floating Headphones (Bottom Right Background) */}
        <motion.div
          animate={{ y: [0, -25, 0], rotate: [0, 12, -12, 0] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute bottom-[15%] right-[12%] text-primary/20 drop-shadow-[0_0_15px_rgba(99,102,241,0.25)] hidden md:block select-none"
        >
          <Headphones size={70} strokeWidth={1} />
        </motion.div>

        {/* Floating Sliders / Mixing Controls (Bottom Center) */}
        <motion.div
          animate={{ y: [0, -15, 0], x: [0, 10, -10, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[10%] left-[30%] text-secondary/10 hidden lg:block select-none"
        >
          <Sliders size={60} strokeWidth={1.2} />
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
          >

            
            <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black mb-3 block select-none text-foreground/45 tracking-tight">I am</span>
            <h1 className="text-4xl min-[360px]:text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-10 leading-[0.9] select-none flex flex-wrap justify-center lg:justify-start gap-x-3 gap-y-1">
              <GradientText className="inline-block">
                {firstName}
              </GradientText>
              <span className="text-foreground">{lastName}</span>
            </h1>

            {/* Locked Subheadline Row */}
            <div className="text-[7.5px] min-[375px]:text-[9.5px] sm:text-xs md:text-sm font-black tracking-[0.05em] min-[375px]:tracking-[0.12em] sm:tracking-[0.25em] uppercase text-secondary mb-10 w-full flex flex-row flex-nowrap items-center justify-center lg:justify-start gap-x-1 sm:gap-x-3 select-none whitespace-nowrap">
              <span>Content Creator</span>
              <span className="text-white/20 mx-0.5 sm:mx-1">|</span>
              <span>Reel Creator</span>
              <span className="text-white/20 mx-0.5 sm:mx-1">|</span>
              <span>Social Media Manager</span>
            </div>


            {bio_summary && (
              <p className="text-muted text-sm md:text-base max-w-xl mb-10 leading-relaxed">
                {bio_summary}
              </p>
            )}
            
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center lg:justify-start items-center">
              <a href="#/work" className="btn-primary min-w-[180px] group text-center flex justify-center items-center gap-2">
                View Content 
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#/contact" className="btn-secondary min-w-[180px] group text-center flex justify-center items-center gap-2">
                Let's Connect
                <Mail size={16} className="group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Content Creator Studio Camera Frame */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ 
              opacity: 1, 
              x: 0,
              y: [0, -12, 0] 
            }}
            transition={{ 
              opacity: { duration: 0.8, ease: "easeOut", delay: 0.15 },
              x: { duration: 0.8, ease: "easeOut", delay: 0.15 },
              y: { duration: 6, repeat: Infinity, ease: "easeInOut" }
            }}
            className="lg:col-span-5 flex justify-center items-center w-full relative group cursor-pointer"
          >
            
            <div className="relative z-10 aspect-[3/4] w-full max-w-[340px] rounded-3xl overflow-hidden p-[3px] bg-gradient-to-tr from-pink-500 via-purple-600 to-cyan-400 transition-all duration-500 group-hover:shadow-[0_0_60px_-10px_rgba(236,72,153,0.7)] w-full">
              {/* Studio Backdrop Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10 z-10 pointer-events-none" />
              
              <div className="relative w-full h-full bg-black rounded-[21px] overflow-hidden">
                <img 
                  src={omGhogareImg} 
                  alt="Om Ghogare" 
                  className="w-full h-full object-cover filter brightness-[1.04] contrast-[1.01] transition-transform duration-700 group-hover:scale-105"
                />

                {/* Viewfinder REC Dot */}
                <div className="absolute top-6 left-6 z-20 flex items-center gap-1.5 px-2 py-1 rounded bg-black/50 border border-white/10 text-[9px] font-black uppercase text-white tracking-widest select-none">
                <motion.span 
                    animate={{ opacity: [1, 1, 0, 0] }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: "linear", times: [0, 0.49, 0.5, 0.99] }}
                    className="w-2.5 h-2.5 rounded-full bg-red-600" 
                  />
                  REC
                </div>

                {/* Viewfinder ISO/Resolution Stats */}
                <div className="absolute bottom-6 right-6 z-20 px-2 py-1 rounded bg-black/50 border border-white/10 text-[8px] font-bold text-white tracking-widest select-none uppercase">
                  4K 60FPS
                </div>

                {/* Camera viewport brackets with motion hover offsets */}
                <span className="absolute top-6 right-6 w-3 h-3 border-t-2 border-r-2 border-white/50 pointer-events-none transition-transform duration-500 group-hover:translate-x-1.5 group-hover:-translate-y-1.5" />
                <span className="absolute top-6 left-6 w-3 h-3 border-t-2 border-l-2 border-white/50 pointer-events-none transition-transform duration-500 group-hover:-translate-x-1.5 group-hover:-translate-y-1.5" style={{ marginLeft: '45px' }} />
                <span className="absolute bottom-6 right-6 w-3 h-3 border-b-2 border-r-2 border-white/50 pointer-events-none transition-transform duration-500 group-hover:translate-x-1.5 group-hover:translate-y-1.5" />
                <span className="absolute bottom-6 left-6 w-3 h-3 border-b-2 border-l-2 border-white/50 pointer-events-none transition-transform duration-500 group-hover:-translate-x-1.5 group-hover:translate-y-1.5" />
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 pointer-events-none hidden lg:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted/50">Scroll to Explore</span>
        <ChevronDown size={18} className="text-muted/30 animate-bounce" />
      </motion.div>
    </section>
  );
};

export default Hero;
