import React from 'react';
import { cn } from '../../../utils/cn';

interface PromptTipProps {
  text: string;
  onClick: (text: string) => void;
  className?: string;
}

export function PromptTip({ text, onClick, className }: PromptTipProps) {
  return (
    <button 
      onClick={() => onClick(text)}
      className={cn(
        "prompt-tip",
        "bg-gradient-to-r from-gold-dark/10 via-gold/20 to-gold-light/10",
        "px-4 py-2 rounded-full text-sm",
        "border border-gold/20",
        "shadow-lg backdrop-blur-sm",
        "text-gold-light/90",
        "hover:text-gold-light hover:border-gold/30",
        "transition-all duration-300",
        "whitespace-nowrap",
        "relative group",
        className
      )}
    >
      {text}
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-gold-light/0 via-gold/10 to-gold-dark/0 
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute inset-0 rounded-full bg-primary/5 opacity-0 group-hover:opacity-100 
                    blur-xl transition-opacity duration-300" />
    </button>
  );
}