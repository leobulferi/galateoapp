import React from 'react';
import { cn } from '../../utils/cn';
import type { ModalActionsProps } from './types';

export function ModalActions({ children, className }: ModalActionsProps) {
  return (
    <div className={cn("flex justify-center gap-4", className)}>
      {children}
    </div>
  );
}