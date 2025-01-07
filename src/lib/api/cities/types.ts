export interface CityResult {
  city: string;
  state?: string;
  country: string;
  formatted: string;
}

export interface CitySearchOptions {
  limit?: number;
  types?: string[];
  lang?: string;
}

export interface CitySearchError {
  code: string;
  message: string;
}