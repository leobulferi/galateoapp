import React from 'react';
import { useProfileCreation } from '../../../hooks/useProfileCreation';
import { Button } from '../../../components/ui/Button';
import { InterestTag } from '../components/InterestTag';

const SUGGESTED_INTERESTS = [
  'Travel', 'Music', 'Food', 'Art', 'Sports', 'Movies',
  'Reading', 'Photography', 'Fitness', 'Cooking', 'Dancing',
  'Gaming', 'Hiking', 'Yoga', 'Coffee', 'Wine', 'Tech',
  'Fashion', 'Animals', 'Nature'
];

export function Interests() {
  const { data, updateData, nextStep } = useProfileCreation();
  const selectedInterests = data.interests || [];

  const toggleInterest = (interest: string) => {
    const newInterests = selectedInterests.includes(interest)
      ? selectedInterests.filter(i => i !== interest)
      : [...selectedInterests, interest];
    updateData({ interests: newInterests });
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-2">What are you into?</h1>
        <p className="text-white/60">Select at least 3 interests</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {SUGGESTED_INTERESTS.map((interest) => (
          <InterestTag
            key={interest}
            label={interest}
            selected={selectedInterests.includes(interest)}
            onClick={() => toggleInterest(interest)}
          />
        ))}
      </div>

      <Button 
        onClick={nextStep}
        disabled={selectedInterests.length < 3}
        className="w-full"
      >
        Continue
      </Button>
    </div>
  );
}