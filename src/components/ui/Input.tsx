import React from 'react';
import { cn } from '../../utils/cn';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export function Input({ error, className, ...props }: InputProps) {
  return (
    <div className="space-y-1">
      <input
        className={cn(
          "w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-white/40",
          "focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50",
          "transition-all duration-200",
          error ? "border-red-500/50" : "border-white/10",
          className
        )}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-400">{error}</p>
      )}
    </div>
  );
}