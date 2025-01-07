import React from 'react';
import { cn } from '../../utils/cn';
import { ChevronDown } from 'lucide-react';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  error?: string;
  className?: string;
}

export function Select({ 
  value, 
  onChange, 
  options, 
  placeholder = 'Select an option...', 
  error,
  className 
}: SelectProps) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "w-full appearance-none px-4 py-3 pr-10 bg-white/5 border rounded-xl",
          "text-white placeholder-white/40",
          "focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50",
          "transition-all duration-200",
          error ? "border-red-500/50" : "border-white/10",
          className
        )}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option 
            key={option.value} 
            value={option.value}
            className="bg-background text-white"
          >
            {option.label}
          </option>
        ))}
      </select>
      
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30 pointer-events-none" />
      
      {error && (
        <p className="mt-1 text-sm text-red-400">{error}</p>
      )}
    </div>
  );
}