import React from 'react';
import { Input } from '../ui/Input';
import { cn } from '../../utils/cn';

interface ValidatedInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  touched?: boolean;
}

export function ValidatedInput({ 
  error, 
  touched,
  className,
  ...props 
}: ValidatedInputProps) {
  return (
    <div className="space-y-1">
      <Input
        {...props}
        className={cn(
          className,
          error && touched && "border-red-400 focus:border-red-400 focus:ring-red-400"
        )}
        aria-invalid={error && touched ? 'true' : 'false'}
      />
      {error && touched && (
        <p className="text-sm text-red-400 animate-fadeIn">
          {error}
        </p>
      )}
    </div>
  );
}