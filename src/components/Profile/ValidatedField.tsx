import React from 'react';
import { cn } from '../../utils/cn';

interface ValidatedFieldProps {
  label: string;
  error?: string;
  touched?: boolean;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function ValidatedField({
  label,
  error,
  touched,
  required,
  children,
  className
}: ValidatedFieldProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <label className="block text-sm font-medium text-white">
        {label}
        {required && <span className="text-red-400 ml-1">*</span>}
      </label>

      {children}

      {error && touched && (
        <p className="text-sm text-red-400 animate-fadeIn">
          {error}
        </p>
      )}
    </div>
  );
}