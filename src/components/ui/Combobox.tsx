import React, { useState, useRef, useEffect } from 'react';
import { cn } from '../../utils/cn';
import { ChevronDown, Loader2 } from 'lucide-react';

interface ComboboxProps {
  value: string;
  onChange: (value: string) => void;
  onInputChange: (value: string) => void;
  options: string[];
  placeholder?: string;
  error?: string;
  icon?: React.ReactNode;
  loading?: boolean;
  className?: string;
}

export function Combobox({
  value,
  onChange,
  onInputChange,
  options,
  placeholder,
  error,
  icon,
  loading = false,
  className
}: ComboboxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState(value);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    onInputChange(newValue);
    setIsOpen(true);
  };

  const handleOptionSelect = (option: string) => {
    onChange(option);
    setInputValue(option);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30">
            {icon}
          </div>
        )}
        
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          className={cn(
            "w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-white/40",
            "focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50",
            "transition-all duration-200",
            error ? "border-red-500/50" : "border-white/10",
            icon && "pl-11",
            className
          )}
        />
        
        {loading ? (
          <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30 animate-spin" />
        ) : (
          <ChevronDown 
            className={cn(
              "absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30 transition-transform",
              isOpen && "rotate-180"
            )}
          />
        )}
      </div>

      {isOpen && options.length > 0 && (
        <ul className="absolute z-50 w-full mt-1 bg-background/95 backdrop-blur-sm border 
                    border-white/10 rounded-xl shadow-lg overflow-hidden max-h-60 overflow-y-auto">
          {options.map((option, index) => (
            <li
              key={index}
              onClick={() => handleOptionSelect(option)}
              className="px-4 py-2 text-white/80 hover:bg-white/10 cursor-pointer 
                       transition-colors"
            >
              {option}
            </li>
          ))}
        </ul>
      )}

      {error && (
        <p className="mt-1 text-sm text-red-400">{error}</p>
      )}
    </div>
  );
}