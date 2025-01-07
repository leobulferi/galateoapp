import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { checkUserProfile } from '../lib/profile/checkUserProfile';
import { CHAT_PLACEHOLDERS } from '../lib/constants/chat';

export function useUserProfile() {
  const { user } = useAuth();
  const [hasProfile, setHasProfile] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function checkProfile() {
      if (!user) {
        setHasProfile(false);
        setIsLoading(false);
        return;
      }

      try {
        const exists = await checkUserProfile(user.id);
        setHasProfile(exists);
      } catch (error) {
        console.error('Error checking profile:', error);
        setHasProfile(false);
      } finally {
        setIsLoading(false);
      }
    }

    checkProfile();
  }, [user]);

  const placeholder = isLoading 
    ? CHAT_PLACEHOLDERS.LOADING 
    : hasProfile 
      ? CHAT_PLACEHOLDERS.REGISTERED
      : CHAT_PLACEHOLDERS.DEFAULT;

  return {
    hasProfile,
    isLoading,
    placeholder
  };
}