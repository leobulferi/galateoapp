import React from 'react';
import { cn } from '../../../utils/cn';

interface ProfileSectionProps {
  title: string;
  fields: Array<{ label: string; value: string | number }>;
}

export function ProfileSection({ title, fields }: ProfileSectionProps) {
  return (
    <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 overflow-hidden">
      <div className="px-6 py-4 border-b border-white/10">
        <h2 className="text-lg font-semibold text-white">{title}</h2>
      </div>
      
      <div className="p-6 space-y-4">
        {fields.map((field) => (
          <div key={field.label} className="flex justify-between items-start">
            <span className="text-white/60">{field.label}</span>
            <span className={cn(
              "text-right text-white",
              field.value === '-' && "text-white/40 italic"
            )}>
              {field.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}