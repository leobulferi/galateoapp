import React from 'react';
import { cn } from '../../../utils/cn';

interface ModalActionsProps {
  children: React.ReactNode;
  className?: string;
}

export function ModalActions({ children, className }: ModalActionsProps) {
  return (
    <div className={cn("flex justify-center gap-4", className)}>
      {children}
    </div>
  );
}