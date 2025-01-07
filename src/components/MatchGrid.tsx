import React from 'react';
import { MatchCard } from './MatchCard';
import { cn } from '../utils/cn';

interface Profile {
  id: number;
  name: string;
  age: number;
  location: string;
  image: string;
  description: string;
  interests: string[];
}

interface MatchGridProps {
  matches: Profile[];
  className?: string;
}

export function MatchGrid({ matches, className }: MatchGridProps) {
  if (matches.length === 0) return null;

  return (
    <div className={cn(
      "grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto px-4",
      className
    )}>
      {matches.map((match) => (
        <MatchCard key={match.id} profile={match} />
      ))}
    </div>
  );
}