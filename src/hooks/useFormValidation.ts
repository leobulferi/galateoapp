import { useState, useCallback } from 'react';
import { validateField } from '../lib/validation/profileValidation';

export function useFormValidation() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = useCallback((name: string, value: any) => {
    const result = validateField(name, value);
    setErrors(prev => ({
      ...prev,
      [name]: result.error || ''
    }));
    return result.isValid;
  }, []);

  const handleBlur = useCallback((name: string) => {
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));
  }, []);

  const validateForm = useCallback((data: Record<string, any>) => {
    const newErrors: Record<string, string> = {};
    let isValid = true;

    Object.entries(data).forEach(([name, value]) => {
      const result = validateField(name, value);
      if (!result.isValid) {
        newErrors[name] = result.error || '';
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  }, []);

  return {
    errors,
    touched,
    handleBlur,
    validateField,
    validateForm,
    setTouched
  };
}