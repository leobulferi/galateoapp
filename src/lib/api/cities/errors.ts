export class CitySearchError extends Error {
  constructor(
    message: string,
    public code: string = 'CITY_SEARCH_ERROR'
  ) {
    super(message);
    this.name = 'CitySearchError';
  }

  static fromApiError(error: any): CitySearchError {
    if (error.response?.status === 401) {
      return new CitySearchError('Invalid API key', 'INVALID_API_KEY');
    }
    if (error.response?.status === 429) {
      return new CitySearchError('Too many requests', 'RATE_LIMIT');
    }
    return new CitySearchError(
      error.message || 'Failed to search cities',
      'API_ERROR'
    );
  }
}