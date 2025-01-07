import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { profileSections } from '../lib/profile/sections';
import { useProfileValidation } from './useProfileValidation';
import { useProfile } from './useProfile';

export function useProfileNavigation() {
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [isNavigating, setIsNavigating] = useState(false);
  const navigate = useNavigate();
  const { validateSection } = useProfileValidation();
  const { updateProfile } = useProfile();

  const currentSection = profileSections[currentSectionIndex];
  const isLastSection = currentSectionIndex === profileSections.length - 1;

  const handleNext = async (data: Record<string, any>) => {
    setIsNavigating(true);

    try {
      // Validate current section
      const { isValid, errors } = validateSection(currentSection, data);
      if (!isValid) {
        return { success: false, errors };
      }

      // If last section, save profile and redirect
      if (isLastSection) {
        await updateProfile(data);
        navigate('/profile');
        return { success: true };
      }

      // Move to next section
      setCurrentSectionIndex(prev => prev + 1);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        errors: { submit: 'Failed to save profile' } 
      };
    } finally {
      setIsNavigating(false);
    }
  };

  const handleBack = () => {
    if (currentSectionIndex > 0) {
      setCurrentSectionIndex(prev => prev - 1);
    } else {
      navigate('/');
    }
  };

  return {
    currentSection,
    isLastSection,
    isNavigating,
    handleNext,
    handleBack
  };
}