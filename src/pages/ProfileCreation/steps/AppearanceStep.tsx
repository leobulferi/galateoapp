import React from 'react';
import { useProfileCreation } from '../../../hooks/useProfileCreation';
import { PROFILE_OPTIONS } from '../../../lib/profile/constants';
import { Select } from '../../../components/ui/Select';
import { RangeSlider } from '../../../components/ui/RangeSlider';
import { Button } from '../../../components/ui/Button';

export function AppearanceStep() {
  const { data, updateData, nextStep } = useProfileCreation();

  const heightInFeet = Math.floor(data.height / 30.48);
  const heightInInches = Math.round((data.height / 2.54) % 12);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-gold-light via-gold 
                     to-gold-dark bg-clip-text text-transparent">
          Your Appearance
        </h1>
        <p className="text-white/60">Help others get to know you better</p>
      </div>

      <form className="space-y-6">
        <div className="space-y-4">
          {/* Height Slider */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Height
            </label>
            <RangeSlider
              min={150}
              max={220}
              value={[data.height]}
              onChange={([value]) => updateData({ height: value })}
              className="mb-2"
            />
            <p className="text-sm text-white/60 text-center">
              {heightInFeet}'{heightInInches}" ({data.height} cm)
            </p>
          </div>

          {/* Body Type */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Body Type
            </label>
            <Select
              value={data.bodyType}
              onChange={(value) => updateData({ bodyType: value })}
              options={PROFILE_OPTIONS.bodyTypes.map(type => ({
                value: type,
                label: type
              }))}
            />
          </div>

          {/* Ethnicity */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Ethnicity
            </label>
            <Select
              value={data.ethnicity}
              onChange={(value) => updateData({ ethnicity: value })}
              options={PROFILE_OPTIONS.ethnicities.map(ethnicity => ({
                value: ethnicity,
                label: ethnicity
              }))}
            />
          </div>
        </div>

        <Button 
          onClick={nextStep}
          disabled={!data.bodyType || !data.ethnicity}
          className="w-full"
        >
          Continue
        </Button>
      </form>
    </div>
  );
}