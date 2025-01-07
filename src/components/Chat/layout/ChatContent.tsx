import React from 'react';
import { cn } from '../../../utils/cn';

interface ChatContentProps {
  children: React.ReactNode;
  className?: string;
}

export function ChatContent({ children, className }: ChatContentProps) {
  return (
    <div className="relative flex-1 overflow-hidden">
      <div className={cn(
        "absolute inset-0 overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent",
        "flex flex-col items-center",
        className
      )}>
        <div className="w-full max-w-2xl space-y-6 px-4 pb-24 pt-6">
          {children}
        </div>
      </div>
    </div>
  );
}