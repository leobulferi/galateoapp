import React from 'react';
import { useProfileCreation } from '../../../hooks/useProfileCreation';
import { PROFILE_OPTIONS, RELATIONSHIP_GOALS } from '../../../lib/profile/constants';
import { Select } from '../../../components/ui/Select';
import { RangeSlider } from '../../../components/ui/RangeSlider';
import { MultiSelect } from '../../../components/ui/MultiSelect';
import { Button } from '../../../components/ui/Button';

export function PreferencesStep() {
  const { data, updateData, nextStep } = useProfileCreation();

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-gold-light via-gold 
                     to-gold-dark bg-clip-text text-transparent">
          Your Preferences
        </h1>
        <p className="text-white/60">Tell us what you're looking for</p>
      </div>

      <form className="space-y-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Looking For
            </label>
            <Select
              value={data.lookingFor}
              onChange={(value) => updateData({ lookingFor: value })}
              options={RELATIONSHIP_GOALS}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Age Range
            </label>
            <RangeSlider
              min={18}
              max={100}
              value={[data.ageRange.min, data.ageRange.max]}
              onChange={([min, max]) => updateData({ ageRange: { min, max } })}
            />
            <p className="mt-1 text-sm text-white/60 text-center">
              {data.ageRange.min} - {data.ageRange.max} years old
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Maximum Distance
            </label>
            <RangeSlider
              min={5}
              max={100}
              value={[data.maxDistance]}
              onChange={([value]) => updateData({ maxDistance: value })}
            />
            <p className="mt-1 text-sm text-white/60 text-center">
              Up to {data.maxDistance} km away
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Deal Breakers
            </label>
            <MultiSelect
              value={data.dealBreakers}
              onChange={(values) => updateData({ dealBreakers: values })}
              options={PROFILE_OPTIONS.dealBreakers}
              placeholder="Select deal breakers..."
            />
          </div>
        </div>

        <Button 
          onClick={nextStep}
          className="w-full"
        >
          Complete Profile
        </Button>
      </form>
    </div>
  );
}