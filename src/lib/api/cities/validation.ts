import { CitySearchOptions } from './types';
import { CITIES_API } from './config';

export function validateSearchQuery(query: string): string | null {
  if (!query) {
    return 'Search query is required';
  }
  if (query.length < 2) {
    return 'Search query must be at least 2 characters';
  }
  return null;
}

export function normalizeSearchOptions(options?: Partial<CitySearchOptions>): CitySearchOptions {
  return {
    limit: options?.limit ?? CITIES_API.DEFAULT_OPTIONS.limit,
    types: options?.types ?? CITIES_API.DEFAULT_OPTIONS.types,
    lang: options?.lang ?? CITIES_API.DEFAULT_OPTIONS.lang
  };
}