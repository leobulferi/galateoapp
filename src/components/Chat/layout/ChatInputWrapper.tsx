import React from 'react';
import { cn } from '../../../utils/cn';

interface ChatInputWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export function ChatInputWrapper({ children, className }: ChatInputWrapperProps) {
  return (
    <div className="sticky bottom-0 left-0 right-0 bg-background/80 backdrop-blur-sm">
      <div className="flex justify-center">
        <div className={cn(
          "w-full max-w-2xl px-4 py-4",
          className
        )}>
          {children}
        </div>
      </div>
    </div>
  );
}