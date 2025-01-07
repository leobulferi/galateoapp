import { profiles } from '../data/profiles';

export function findMatches(input: string) {
  const lowercaseInput = input.toLowerCase();
  
  return profiles.filter(profile => {
    // Match by location
    const locationMatch = profile.location.toLowerCase().includes(lowercaseInput);
    
    // Match by interests
    const interestMatch = profile.interests.some(interest => 
      lowercaseInput.includes(interest.toLowerCase())
    );
    
    // Match by features (like hair color, nationality, etc.)
    const featureMatch = profile.features.some(feature =>
      lowercaseInput.includes(feature.toLowerCase())
    );

    return locationMatch || interestMatch || featureMatch;
  }).slice(0, 3); // Return top 3 matches
}