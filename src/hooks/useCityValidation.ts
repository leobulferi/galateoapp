import { useState } from 'react';
import { validateCity } from '../lib/api/cities/client';
import { CitySearchError } from '../lib/api/cities/errors';

export function useCityValidation() {
  const [isValidating, setIsValidating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const checkCity = async (city: string): Promise<boolean> => {
    if (!city?.trim()) {
      setError('City is required');
      return false;
    }

    setIsValidating(true);
    setError(null);

    try {
      const isValid = await validateCity(city);
      if (!isValid) {
        setError('Please enter a valid city name');
      }
      return isValid;
    } catch (error) {
      if (error instanceof CitySearchError) {
        switch (error.code) {
          case 'RATE_LIMIT':
            setError('Too many requests. Please try again in a moment.');
            break;
          case 'INVALID_API_KEY':
            setError('Unable to validate city at the moment.');
            break;
          case 'API_ERROR':
            setError('Service temporarily unavailable. Please try again.');
            break;
          default:
            setError('Failed to validate city. Please try again.');
        }
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
      return false;
    } finally {
      setIsValidating(false);
    }
  };

  return {
    checkCity,
    isValidating,
    error
  };
}