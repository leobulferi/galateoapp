import React from 'react';
import { cn } from '../../../utils/cn';

interface ChatLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export function ChatLayout({ children, className }: ChatLayoutProps) {
  return (
    <div className={cn(
      "flex flex-col h-[calc(100vh-4rem)] bg-background overflow-hidden",
      className
    )}>
      {children}
    </div>
  );
}