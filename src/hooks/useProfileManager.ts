import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { saveProfile, getProfile } from '../lib/profile/storage';
import { generateProfileTags, suggestProfileImprovements } from '../lib/profile/ai';
import type { ProfileData } from '../lib/profile/validation';

export function useProfileManager() {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createOrUpdateProfile = async (data: ProfileData) => {
    if (!user) return;
    
    setIsLoading(true);
    setError(null);

    try {
      // Save basic profile data
      await saveProfile(user.id, data);

      // Generate and save tags
      const tags = await generateProfileTags(data);
      if (tags.length > 0) {
        await saveProfile(user.id, {
          ...data,
          tags
        });
      }

      return { success: true };
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to save profile';
      setError(message);
      throw new Error(message);
    } finally {
      setIsLoading(false);
    }
  };

  const loadProfile = async () => {
    if (!user) return null;
    
    setIsLoading(true);
    setError(null);

    try {
      const profile = await getProfile(user.id);
      return profile;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load profile';
      setError(message);
      throw new Error(message);
    } finally {
      setIsLoading(false);
    }
  };

  const getProfileSuggestions = async () => {
    if (!user) return null;

    try {
      const profile = await getProfile(user.id);
      if (!profile) return null;

      const suggestions = await suggestProfileImprovements(profile);
      return suggestions;
    } catch (err) {
      console.error('Error getting profile suggestions:', err);
      return null;
    }
  };

  return {
    createOrUpdateProfile,
    loadProfile,
    getProfileSuggestions,
    isLoading,
    error
  };
}