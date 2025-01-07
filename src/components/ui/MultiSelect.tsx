import React, { useState, useRef, useEffect } from 'react';
import { X, Check, ChevronDown } from 'lucide-react';
import { cn } from '../../utils/cn';

interface MultiSelectProps {
  value: string[];
  onChange: (value: string[]) => void;
  options: string[];
  placeholder?: string;
  error?: string;
  className?: string;
}

export function MultiSelect({
  value,
  onChange,
  options,
  placeholder = 'Select options...',
  error,
  className
}: MultiSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleOption = (option: string) => {
    const newValue = value.includes(option)
      ? value.filter(v => v !== option)
      : [...value, option];
    onChange(newValue);
  };

  const removeOption = (option: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(value.filter(v => v !== option));
  };

  return (
    <div ref={containerRef} className="relative">
      <div
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "min-h-[44px] px-3 py-2 bg-white/5 border rounded-xl text-white",
          "focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50",
          "transition-all duration-200 cursor-pointer",
          error ? "border-red-500/50" : "border-white/10",
          className
        )}
      >
        <div className="flex flex-wrap gap-1.5">
          {value.length === 0 && (
            <span className="text-white/40">{placeholder}</span>
          )}
          {value.map((option) => (
            <span
              key={option}
              className="inline-flex items-center gap-1 px-2 py-0.5 bg-white/10 
                       rounded-full text-sm"
            >
              {option}
              <button
                onClick={(e) => removeOption(option, e)}
                className="p-0.5 hover:bg-white/20 rounded-full transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
        <ChevronDown 
          className={cn(
            "absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30 transition-transform",
            isOpen && "rotate-180"
          )}
        />
      </div>

      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-background/95 backdrop-blur-sm border 
                     border-white/10 rounded-xl shadow-lg overflow-hidden">
          <div className="max-h-60 overflow-y-auto">
            {options.map((option) => (
              <div
                key={option}
                onClick={() => toggleOption(option)}
                className="flex items-center gap-2 px-3 py-2 hover:bg-white/10 cursor-pointer 
                         transition-colors"
              >
                <div className={cn(
                  "w-4 h-4 rounded border transition-colors flex items-center justify-center",
                  value.includes(option)
                    ? "bg-gold border-gold"
                    : "border-white/30"
                )}>
                  {value.includes(option) && (
                    <Check className="w-3 h-3 text-background" />
                  )}
                </div>
                <span className="text-white/80">{option}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {error && (
        <p className="mt-1 text-sm text-red-400">{error}</p>
      )}
    </div>
  );
}