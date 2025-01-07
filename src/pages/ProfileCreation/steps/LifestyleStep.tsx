import React from 'react';
import { useProfileCreation } from '../../../hooks/useProfileCreation';
import { PROFILE_OPTIONS, FREQUENCY_OPTIONS } from '../../../lib/profile/constants';
import { Select } from '../../../components/ui/Select';
import { Button } from '../../../components/ui/Button';
import { MultiSelect } from '../../../components/ui/MultiSelect';

export function LifestyleStep() {
  const { data, updateData, nextStep } = useProfileCreation();

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-gold-light via-gold 
                     to-gold-dark bg-clip-text text-transparent">
          Lifestyle
        </h1>
        <p className="text-white/60">Tell us about your lifestyle preferences</p>
      </div>

      <form className="space-y-6">
        <div className="space-y-4">
          {/* Drinking */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Drinking
            </label>
            <Select
              value={data.drinking}
              onChange={(value) => updateData({ drinking: value })}
              options={FREQUENCY_OPTIONS}
            />
          </div>

          {/* Smoking */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Smoking
            </label>
            <Select
              value={data.smoking}
              onChange={(value) => updateData({ smoking: value })}
              options={FREQUENCY_OPTIONS}
            />
          </div>

          {/* Diet */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Diet
            </label>
            <Select
              value={data.diet}
              onChange={(value) => updateData({ diet: value })}
              options={PROFILE_OPTIONS.diets.map(diet => ({
                value: diet,
                label: diet
              }))}
            />
          </div>

          {/* Languages */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Languages
            </label>
            <MultiSelect
              value={data.languages}
              onChange={(values) => updateData({ languages: values })}
              options={PROFILE_OPTIONS.languages}
              placeholder="Select languages..."
            />
          </div>
        </div>

        <Button 
          onClick={nextStep}
          disabled={!data.diet || data.languages.length === 0}
          className="w-full"
        >
          Continue
        </Button>
      </form>
    </div>
  );
}