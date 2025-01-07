import React from 'react';
import { MatchCard } from './MatchCard';

interface Match {
  id: number;
  name: string;
  age: number;
  location: string;
  image: string;
  description: string;
  interests: string[];
}

interface MatchGridProps {
  matches: Match[];
}

export function MatchGrid({ matches }: MatchGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 my-6">
      {matches.map((match) => (
        <MatchCard key={match.id} profile={match} />
      ))}
    </div>
  );
}