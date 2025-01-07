import React from 'react';
import { Select } from '../ui/Select';
import { cn } from '../../utils/cn';

interface ValidatedSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  error?: string;
  touched?: boolean;
  placeholder?: string;
  className?: string;
}

export function ValidatedSelect({
  error,
  touched,
  className,
  ...props
}: ValidatedSelectProps) {
  return (
    <div className="space-y-1">
      <Select
        {...props}
        className={cn(
          className,
          error && touched && "border-red-400 focus:border-red-400 focus:ring-red-400"
        )}
      />
      {error && touched && (
        <p className="text-sm text-red-400 animate-fadeIn">
          {error}
        </p>
      )}
    </div>
  );
}