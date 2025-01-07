import React from 'react';
import { useProfileCreation } from '../../../hooks/useProfileCreation';
import { Button } from '../../../components/ui/Button';
import { RangeSlider } from '../../../components/ui/RangeSlider';
import { Select } from '../../../components/ui/Select';

export function Preferences() {
  const { data, updateData, completeProfile } = useProfileCreation();
  const preferences = data.preferences || {};

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-2">Your Preferences</h1>
        <p className="text-white/60">Help us find your perfect match</p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-white mb-2">
            Age Range
          </label>
          <RangeSlider
            min={18}
            max={100}
            value={[
              preferences.minAge || 18,
              preferences.maxAge || 35
            ]}
            onChange={([min, max]) => updateData({
              preferences: { ...preferences, minAge: min, maxAge: max }
            })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-white mb-2">
            Maximum Distance
          </label>
          <Select
            value={preferences.maxDistance || 25}
            onChange={(value) => updateData({
              preferences: { ...preferences, maxDistance: value }
            })}
            options={[
              { value: 5, label: '5 km' },
              { value: 10, label: '10 km' },
              { value: 25, label: '25 km' },
              { value: 50, label: '50 km' },
              { value: 100, label: '100 km' }
            ]}
          />
        </div>
      </div>

      <Button 
        onClick={completeProfile}
        className="w-full"
      >
        Complete Profile
      </Button>
    </div>
  );
}