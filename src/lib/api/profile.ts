import { supabase } from '../supabase/client';
import type { Profile, DatePreferences, NotificationSettings } from '../../types/profile';

export async function getProfile(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) throw error;
  return data as Profile;
}

export async function updateProfile(userId: string, updates: Partial<Profile>) {
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .single();

  if (error) throw error;
  return data as Profile;
}

export async function updateDatePreferences(userId: string, preferences: Partial<DatePreferences>) {
  const { data: currentData } = await supabase
    .from('profiles')
    .select('date_preferences')
    .eq('id', userId)
    .single();

  const updatedPreferences = {
    ...currentData?.date_preferences,
    ...preferences
  };

  const { data, error } = await supabase
    .from('profiles')
    .update({ date_preferences: updatedPreferences })
    .eq('id', userId)
    .select()
    .single();

  if (error) throw error;
  return data as Profile;
}

export async function updateNotificationSettings(userId: string, settings: Partial<NotificationSettings>) {
  const { data: currentData } = await supabase
    .from('profiles')
    .select('notification_settings')
    .eq('id', userId)
    .single();

  const updatedSettings = {
    ...currentData?.notification_settings,
    ...settings
  };

  const { data, error } = await supabase
    .from('profiles')
    .update({ notification_settings: updatedSettings })
    .eq('id', userId)
    .select()
    .single();

  if (error) throw error;
  return data as Profile;
}