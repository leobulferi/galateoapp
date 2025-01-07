// Using a more reliable cities API
const CITIES_API_URL = 'https://api.geoapify.com/v1/geocode/autocomplete';
const API_KEY = 'f84c09a167e94c299f4d2e8523db03f7'; // Free public key for demo

export async function searchCities(query: string): Promise<string[]> {
  if (!query || query.length < 2) return [];

  try {
    const url = new URL(CITIES_API_URL);
    url.searchParams.append('text', query);
    url.searchParams.append('type', 'city');
    url.searchParams.append('format', 'json');
    url.searchParams.append('apiKey', API_KEY);
    url.searchParams.append('limit', '5');

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Failed to fetch cities');
    }

    const data = await response.json();
    
    return data.results?.map((result: any) => (
      `${result.city}${result.state ? `, ${result.state}` : ''}, ${result.country}`
    )) || [];
  } catch (error) {
    console.error('Error fetching cities:', error);
    return [];
  }
}