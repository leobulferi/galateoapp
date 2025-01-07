import React from 'react';
import { PromptTip } from './PromptTip';
import { cn } from '../../../utils/cn';

interface ScrollingPromptsProps {
  direction: 'left' | 'right';
  onPromptClick: (text: string) => void;
  className?: string;
}

const prompts = [
  "Find me someone who loves hiking and sunsets",
  "I want to go on a dinner date with a foodie",
  "Show me someone who enjoys quiet nights and deep conversations",
  "Take me to a rooftop bar with live jazz music",
  "Find a book lover who's also into yoga",
  "Match me with someone who wants to explore street food in Milan"
];

export function ScrollingPrompts({ direction, onPromptClick, className }: ScrollingPromptsProps) {
  return (
    <div className={cn(
      "carousel-container w-full overflow-hidden whitespace-nowrap", 
      className
    )}>
      <div 
        className={cn(
          "inline-flex gap-3 py-1",
          direction === 'left' ? 'animate-scroll-left' : 'animate-scroll-right',
          "hover:[animation-play-state:paused]"
        )}
      >
        {/* Double the items for seamless loop */}
        {[...prompts, ...prompts].map((prompt, index) => (
          <PromptTip 
            key={`${prompt}-${index}`} 
            text={prompt}
            onClick={onPromptClick}
            className={cn(
              "transform transition-transform duration-200",
              "hover:scale-105 hover:z-10"
            )}
          />
        ))}
      </div>
    </div>
  );
}