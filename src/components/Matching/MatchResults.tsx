import React from 'react';
import { MatchCard } from '../MatchCard';
import type { UserPreferences } from '../../types/matching';
import { findMatches } from '../../utils/matching';

interface MatchResultsProps {
  preferences: UserPreferences;
}

export function MatchResults({ preferences }: MatchResultsProps) {
  const matches = findMatches(preferences);

  return (
    <div className="w-full max-w-6xl space-y-8">
      <h2 className="text-2xl font-semibold text-white text-center">
        We Found Your Perfect Matches
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {matches.map((match) => (
          <MatchCard key={match.id} profile={match} />
        ))}
      </div>
    </div>
  );
}