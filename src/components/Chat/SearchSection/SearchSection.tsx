import React, { useState } from 'react';
import { SearchBar } from '../SearchBar/SearchBar';
import { ScrollingPrompts } from '../PromptTips/ScrollingPrompts';
import { CHAT_PLACEHOLDERS } from '../../../lib/constants/chat';
import { cn } from '../../../utils/cn';

interface SearchSectionProps {
  onSubmit: (text: string) => void;
  className?: string;
}

export function SearchSection({ onSubmit, className }: SearchSectionProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSubmit(input);
    setInput('');
  };

  const handlePromptClick = (text: string) => {
    onSubmit(text);
    setInput('');
  };

  return (
    <div className={cn("w-full", className)}>
      <div className="w-full max-w-2xl mx-auto px-4">
        <div className="space-y-8">
          {/* Top scrolling prompts */}
          <div className="h-12 overflow-hidden">
            <ScrollingPrompts 
              direction="left" 
              onPromptClick={handlePromptClick}
            />
          </div>

          {/* Search bar */}
          <SearchBar
            value={input}
            onChange={setInput}
            onSubmit={handleSubmit}
            placeholder={CHAT_PLACEHOLDERS.DEFAULT}
          />

          {/* Bottom scrolling prompts */}
          <div className="h-12 overflow-hidden">
            <ScrollingPrompts 
              direction="right" 
              onPromptClick={handlePromptClick}
            />
          </div>
        </div>
      </div>
    </div>
  );
}