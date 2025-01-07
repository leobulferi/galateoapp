import React from 'react';
import { cn } from '../../../utils/cn';

interface StepTransitionProps {
  show: boolean;
  children: React.ReactNode;
}

export function StepTransition({ show, children }: StepTransitionProps) {
  return (
    <div
      className={cn(
        "absolute inset-0 transition-all duration-500 ease-in-out transform",
        show 
          ? "opacity-100 translate-y-0 pointer-events-auto" 
          : "opacity-0 translate-y-8 pointer-events-none"
      )}
    >
      {children}
    </div>
  );
}