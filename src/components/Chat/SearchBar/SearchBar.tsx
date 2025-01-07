import React from 'react';
import { Send } from 'lucide-react';
import { CHAT_PLACEHOLDERS } from '../../../lib/constants/chat';
import { cn } from '../../../utils/cn';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  placeholder?: string;
  className?: string;
}

export function SearchBar({ 
  value, 
  onChange, 
  onSubmit, 
  placeholder = CHAT_PLACEHOLDERS.DEFAULT,
  className 
}: SearchBarProps) {
  return (
    <form onSubmit={onSubmit} className={cn("relative w-full", className)}>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-6 py-4 bg-gray-800/90 backdrop-blur-sm border border-gray-700 
                 rounded-full text-white placeholder-gray-400 focus:outline-none 
                 focus:border-primary focus:ring-1 focus:ring-primary shadow-lg 
                 transition-all"
      />
      <button
        type="submit"
        className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-primary 
                 rounded-full hover:bg-primary/90 transition-colors group"
      >
        <Send className="h-5 w-5 text-background" />
      </button>
    </form>
  );
}