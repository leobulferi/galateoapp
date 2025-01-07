import React from 'react';
import { cn } from '../../utils/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}

export function Button({ 
  children, 
  variant = 'primary', 
  className,
  disabled,
  ...props 
}: ButtonProps) {
  return (
    <button
      className={cn(
        "px-6 py-3 rounded-xl font-medium transition-all duration-300",
        variant === 'primary' && "bg-gradient-to-r from-gold-light via-gold to-gold-dark text-background",
        variant === 'secondary' && "bg-white/10 text-white hover:bg-white/20",
        disabled && "opacity-50 cursor-not-allowed",
        !disabled && variant === 'primary' && "hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]",
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}