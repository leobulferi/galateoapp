import { useState } from 'react';
import { profileSections } from '../lib/profile/sections';

export function useProfileCreation() {
  const [currentStep, setCurrentStep] = useState(0);
  const [data, setData] = useState({});
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentSection = profileSections[currentStep];

  const validateSection = () => {
    const newErrors = {};
    currentSection.fields.forEach(field => {
      if (field.validation?.required && !data[field.name]) {
        newErrors[field.name] = `${field.label} is required.`;
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const updateData = (updates) => {
    setData(prev => ({ ...prev, ...updates }));
  };

  const nextStep = async () => {
    if (!validateSection()) return; // Blocca se ci sono errori
    if (currentStep < profileSections.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      console.log('Profile completed:', data); // Qui puoi inviare i dati
    }
  };

  const previousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  return {
    currentStep,
    data,
    errors,
    isSubmitting,
    updateData,
    nextStep,
    previousStep,
  };
}