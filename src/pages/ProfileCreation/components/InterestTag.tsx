import React from 'react';
import { cn } from '../../../utils/cn';

interface InterestTagProps {
  label: string;
  selected: boolean;
  onClick: () => void;
}

export function InterestTag({ label, selected, onClick }: InterestTagProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
        selected
          ? "bg-gradient-to-r from-gold-light via-gold to-gold-dark text-background"
          : "bg-white/5 text-white/80 hover:bg-white/10"
      )}
    >
      {label}
    </button>
  );
}