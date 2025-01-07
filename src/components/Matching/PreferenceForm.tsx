import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { UserPreferences } from '../../types/matching';

interface PreferenceFormProps {
  onSubmit: (preferences: UserPreferences) => void;
}

export function PreferenceForm({ onSubmit }: PreferenceFormProps) {
  const [step, setStep] = useState(0);
  const [preferences, setPreferences] = useState<Partial<UserPreferences>>({});

  const questions = [
    {
      key: 'dateType',
      question: 'What kind of date would you prefer?',
      options: ['Coffee', 'Dinner', 'Activity', 'Cultural']
    },
    {
      key: 'location',
      question: 'Where would you like to meet?',
      options: ['City Center', 'Quiet Neighborhood', 'Nature', 'Trendy Area']
    },
    {
      key: 'interests',
      question: 'What interests should your date share?',
      options: ['Art', 'Music', 'Food', 'Sports', 'Travel', 'Books'],
      multiple: true
    }
  ];

  const currentQuestion = questions[step];

  const handleOptionSelect = (option: string) => {
    if (currentQuestion.multiple) {
      const current = preferences[currentQuestion.key as keyof UserPreferences] as string[] || [];
      const updated = current.includes(option)
        ? current.filter(item => item !== option)
        : [...current, option];
      
      setPreferences(prev => ({
        ...prev,
        [currentQuestion.key]: updated
      }));
    } else {
      setPreferences(prev => ({
        ...prev,
        [currentQuestion.key]: option
      }));
      
      if (step < questions.length - 1) {
        setStep(prev => prev + 1);
      } else {
        onSubmit(preferences as UserPreferences);
      }
    }
  };

  return (
    <div className="w-full max-w-xl bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-white">
          {currentQuestion.question}
        </h2>
        
        <div className="grid grid-cols-2 gap-3">
          {currentQuestion.options.map((option) => (
            <button
              key={option}
              onClick={() => handleOptionSelect(option)}
              className={`p-4 rounded-xl border transition-all duration-300
                ${currentQuestion.multiple && (preferences[currentQuestion.key as keyof UserPreferences] as string[] || []).includes(option)
                  ? 'border-gold bg-gold/10 text-gold'
                  : 'border-white/10 hover:border-white/30 text-white/80 hover:text-white'
                }`}
            >
              {option}
            </button>
          ))}
        </div>

        {currentQuestion.multiple && (
          <button
            onClick={() => onSubmit(preferences as UserPreferences)}
            className="w-full mt-6 py-3 bg-gradient-to-r from-gold-light via-gold to-gold-dark
                     text-background rounded-xl font-medium flex items-center justify-center gap-2
                     hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300"
          >
            Continue
            <ArrowRight className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}