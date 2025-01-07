import React, { useState } from 'react';
import { PreferenceForm } from './PreferenceForm';
import { MatchResults } from './MatchResults';
import { MatchingProgress } from './MatchingProgress';
import type { UserPreferences } from '../../types/matching';

export function MatchingInterface() {
  const [step, setStep] = useState<'preferences' | 'matching' | 'results'>('preferences');
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);

  const handlePreferencesSubmit = (prefs: UserPreferences) => {
    setPreferences(prefs);
    setStep('matching');
    // Simulate matching process
    setTimeout(() => setStep('results'), 2000);
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center p-4">
      {step === 'preferences' && (
        <PreferenceForm onSubmit={handlePreferencesSubmit} />
      )}
      
      {step === 'matching' && (
        <MatchingProgress />
      )}
      
      {step === 'results' && preferences && (
        <MatchResults preferences={preferences} />
      )}
    </div>
  );
}