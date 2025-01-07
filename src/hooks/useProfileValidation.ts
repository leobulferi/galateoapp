import { validateField } from '../lib/validation/profileValidation';
import type { ProfileSection } from '../lib/profile/types';

export function useProfileValidation() {
  const validateSection = (section: ProfileSection, data: Record<string, any>) => {
    const errors: Record<string, string> = {};
    let isValid = true;

    section.fields.forEach(field => {
      if (field.validation?.required || data[field.name]) {
        const result = validateField(field.name, data[field.name]);
        if (!result.isValid) {
          errors[field.name] = result.error || 'Invalid value';
          isValid = false;
        }
      }
    });

    return { isValid, errors };
  };

  return { validateSection };
}