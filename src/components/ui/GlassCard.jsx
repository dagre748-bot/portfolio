import React from 'react';
import { cn } from '../../lib/utils';

const GlassCard = ({ children, className, ...props }) => {
  return (
    <div 
      className={cn(
        "glass-card border border-white/10 group transition-all duration-500 hover:shadow-primary/10 hover:shadow-2xl hover:-translate-y-1",
        className
      )} 
      {...props}
    >
      {children}
    </div>
  );
};

export default GlassCard;
