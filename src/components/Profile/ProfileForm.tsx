import React from 'react';
import { useProfileCreation } from '../../hooks/useProfileCreation';
import { profileSections } from '../../lib/profile/sections';
import { ProfileSection } from './ProfileSection';
import { Button } from '../ui/Button';

export function ProfileForm() {
  const { data, updateData, currentStep, nextStep, isSubmitting } = useProfileCreation();
  const currentSection = profileSections[currentStep];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await nextStep();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-gold-light via-gold 
                     to-gold-dark bg-clip-text text-transparent">
          {currentSection.title}
        </h1>
        <p className="text-white/60">{currentSection.description}</p>
      </div>

      <ProfileSection
        section={currentSection}
        data={data}
        onChange={updateData}
      />

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full"
      >
        {currentStep === profileSections.length - 1 ? 'Complete Profile' : 'Continue'}
      </Button>
    </form>
  );
}
