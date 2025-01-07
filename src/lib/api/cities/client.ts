import { CITIES_API } from './config';
import { CitySearchError } from './errors';
import type { CityResult } from './types';

export async function validateCity(city: string): Promise<boolean> {
  if (!city?.trim()) {
    return false;
  }

  try {
    const url = new URL(CITIES_API.BASE_URL);
    url.searchParams.append('text', city);
    url.searchParams.append('format', 'json');
    url.searchParams.append('apiKey', CITIES_API.KEY);
    url.searchParams.append('limit', '1');
    url.searchParams.append('type', 'city');

    const response = await fetch(url);
    
    // Handle non-OK responses explicitly
    if (!response.ok) {
      if (response.status === 429) {
        throw new CitySearchError('Rate limit exceeded', 'RATE_LIMIT');
      }
      if (response.status === 401) {
        throw new CitySearchError('Invalid API key', 'INVALID_API_KEY');
      }
      throw new CitySearchError(`HTTP error! status: ${response.status}`, 'API_ERROR');
    }

    const data = await response.json();
    return data.features?.length > 0;
  } catch (error) {
    if (error instanceof CitySearchError) {
      throw error;
    }
    throw new CitySearchError('Failed to validate city', 'VALIDATION_ERROR');
  }
}