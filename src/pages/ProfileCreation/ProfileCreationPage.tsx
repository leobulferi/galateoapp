import React from 'react';
import { useProfileCreation } from '../../hooks/useProfileCreation';
import { StepIndicator } from './components/StepIndicator';
import { StepTransition } from './components/StepTransition';
import { BackButton } from '../../components/common/BackButton';
import { BasicInfo } from './steps/BasicInfo';
import { AppearanceStep } from './steps/AppearanceStep';
import { LifestyleStep } from './steps/LifestyleStep';
import { EducationStep } from './steps/EducationStep';
import { PersonalityStep } from './steps/PersonalityStep';
import { PreferencesStep } from './steps/PreferencesStep';

export function ProfileCreationPage() {
  const { currentStep, progress } = useProfileCreation();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Background Elements */}
      <div className="fixed inset-0 bg-gradient-to-b from-background via-background/95 to-background -z-20" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(212,175,55,0.1),_transparent_50%)] -z-10" />
      
      {/* Back Button */}
      <BackButton />
      
      {/* Progress Bar */}
      <div className="sticky top-0 h-1 bg-white/10 z-50">
        <div 
          className="h-full bg-gradient-to-r from-gold-light via-gold to-gold-dark transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center max-w-xl w-full mx-auto px-4 py-12">
        {/* Step Indicator */}
        <div className="mb-12">
          <StepIndicator 
            currentStep={['basic', 'appearance', 'lifestyle', 'education', 'personality', 'preferences'].indexOf(currentStep)}
            totalSteps={6}
          />
        </div>

        {/* Steps Container */}
        <div className="w-full relative min-h-[400px]">
          <StepTransition show={currentStep === 'basic'}>
            <BasicInfo />
          </StepTransition>

          <StepTransition show={currentStep === 'appearance'}>
            <AppearanceStep />
          </StepTransition>

          <StepTransition show={currentStep === 'lifestyle'}>
            <LifestyleStep />
          </StepTransition>

          <StepTransition show={currentStep === 'education'}>
            <EducationStep />
          </StepTransition>

          <StepTransition show={currentStep === 'personality'}>
            <PersonalityStep />
          </StepTransition>

          <StepTransition show={currentStep === 'preferences'}>
            <PreferencesStep />
          </StepTransition>
        </div>
      </div>
    </div>
  );
}