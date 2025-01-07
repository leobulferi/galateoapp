import React from 'react';
import { useProfileCreation } from '../../../hooks/useProfileCreation';
import { PROFILE_OPTIONS } from '../../../lib/profile/constants';
import { Select } from '../../../components/ui/Select';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';

export function EducationStep() {
  const { data, updateData, nextStep } = useProfileCreation();

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-gold-light via-gold 
                     to-gold-dark bg-clip-text text-transparent">
          Education & Career
        </h1>
        <p className="text-white/60">Tell us about your background</p>
      </div>

      <form className="space-y-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Education Level
            </label>
            <Select
              value={data.education}
              onChange={(value) => updateData({ education: value })}
              options={PROFILE_OPTIONS.educationLevels.map(level => ({
                value: level,
                label: level
              }))}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Occupation
            </label>
            <Input
              placeholder="What do you do?"
              value={data.occupation}
              onChange={(e) => updateData({ occupation: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Income Range
            </label>
            <Select
              value={data.income}
              onChange={(value) => updateData({ income: value })}
              options={PROFILE_OPTIONS.incomeRanges.map(range => ({
                value: range,
                label: range
              }))}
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