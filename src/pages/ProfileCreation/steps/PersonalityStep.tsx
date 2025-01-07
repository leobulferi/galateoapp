import React from 'react';
import { useProfileCreation } from '../../../hooks/useProfileCreation';
import { PROFILE_OPTIONS } from '../../../lib/profile/constants';
import { Select } from '../../../components/ui/Select';
import { MultiSelect } from '../../../components/ui/MultiSelect';
import { Textarea } from '../../../components/ui/Textarea';
import { Button } from '../../../components/ui/Button';

export function PersonalityStep() {
  const { data, updateData, nextStep } = useProfileCreation();

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-gold-light via-gold 
                     to-gold-dark bg-clip-text text-transparent">
          Your Personality
        </h1>
        <p className="text-white/60">Help others get to know you</p>
      </div>

      <form className="space-y-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Personality Type
            </label>
            <Select
              value={data.personalityType}
              onChange={(value) => updateData({ personalityType: value })}
              options={PROFILE_OPTIONS.personalityTypes.map(type => ({
                value: type,
                label: type
              }))}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Interests
            </label>
            <MultiSelect
              value={data.interests}
              onChange={(values) => updateData({ interests: values })}
              options={[
                'Travel', 'Music', 'Food', 'Art', 'Sports',
                'Reading', 'Photography', 'Fitness', 'Cooking',
                'Dancing', 'Gaming', 'Hiking', 'Yoga', 'Movies'
              ]}
              placeholder="Select your interests..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Bio
            </label>
            <Textarea
              value={data.bio}
              onChange={(e) => updateData({ bio: e.target.value })}
              placeholder="Tell us about yourself..."
              rows={4}
            />
          </div>
        </div>

        <Button 
          onClick={nextStep}
          className="w-full"
        >
          Continue
        </Button>
      </form>
    </div>
  );
}