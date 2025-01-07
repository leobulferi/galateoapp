export const CITIES_API = {
  BASE_URL: 'https://api.geoapify.com/v1/geocode/autocomplete',
  KEY: 'f84c09a167e94c299f4d2e8523db03f7', // Free public key for demo
  DEFAULT_OPTIONS: {
    limit: 5,
    types: ['city'],
    lang: 'en'
  }
} as const;