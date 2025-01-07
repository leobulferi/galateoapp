import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { cn } from '../../utils/cn';

interface ChatInputProps {
  onSubmit: (text: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export function ChatInput({ 
  onSubmit, 
  placeholder = 'Type a message...', 
  disabled = false,
  className 
}: ChatInputProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || disabled) return;
    onSubmit(input);
    setInput('');
  };

  return (
    <form onSubmit={handleSubmit} className={className}>
      <div className="relative">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          className={cn(
            "w-full px-6 py-4 bg-white/5 border border-white/10 rounded-full",
            "text-white placeholder-white/40 focus:outline-none focus:border-gold/50",
            "focus:ring-1 focus:ring-gold/50 transition-all shadow-lg",
            disabled && "opacity-50 cursor-not-allowed"
          )}
        />
        <button
          type="submit"
          disabled={disabled || !input.trim()}
          className={cn(
            "absolute right-2 top-1/2 -translate-y-1/2 p-3",
            "bg-gradient-to-r from-gold-light via-gold to-gold-dark",
            "rounded-full text-background transition-all duration-300",
            "hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]",
            "disabled:opacity-50 disabled:cursor-not-allowed"
          )}
        >
          <Send className="h-5 w-5" />
        </button>
      </div>
    </form>
  );
}