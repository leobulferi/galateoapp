export interface UserPreferences {
  dateType: 'Coffee' | 'Dinner' | 'Activity' | 'Cultural';
  location: 'City Center' | 'Quiet Neighborhood' | 'Nature' | 'Trendy Area';
  interests: string[];
}

export interface Profile {
  id: number;
  name: string;
  age: number;
  location: string;
  image: string;
  interests: string[];
  description: string;
  datePreferences: string[];
  locationPreferences: string[];
}