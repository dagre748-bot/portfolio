import React from 'react';
import { cn } from '../../lib/utils';

const GradientText = ({ children, className, ...props }) => {
  return (
    <span 
      className={cn(
        "text-gradient font-bold drop-shadow-sm", 
        className
      )} 
      {...props}
    >
      {children}
    </span>
  );
};

export default GradientText;
