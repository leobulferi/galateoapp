import { useState, useEffect, useCallback } from 'react';
import { searchCities } from '../lib/api/cities/client';
import type { CityResult } from '../lib/api/cities/types';
import { CitySearchError } from '../lib/api/cities/errors';

export function useCitySearch() {
  const [query, setQuery] = useState('');
  const [cities, setCities] = useState<CityResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCities = useCallback(async (searchQuery: string) => {
    if (!searchQuery || searchQuery.length < 2) {
      setCities([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const results = await searchCities(searchQuery);
      setCities(results);
    } catch (error) {
      if (error instanceof CitySearchError) {
        switch (error.code) {
          case 'VALIDATION_ERROR':
            setError('Please enter at least 2 characters');
            break;
          case 'RATE_LIMIT':
            setError('Too many searches. Please try again in a moment.');
            break;
          default:
            setError('Failed to load cities. Please try typing your city manually.');
        }
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
      setCities([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const debounceTimeout = setTimeout(() => {
      fetchCities(query);
    }, 300);

    return () => clearTimeout(debounceTimeout);
  }, [query, fetchCities]);

  return {
    cities: cities.map(city => city.formatted),
    loading,
    error,
    setQuery
  };
}