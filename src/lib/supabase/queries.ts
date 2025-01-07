import { supabase } from './client';
import { handleSupabaseError } from './errors';
import type { Database } from './types';

type Profile = Database['public']['Tables']['profiles']['Row'];
type ProfileUpdate = Database['public']['Tables']['profiles']['Update'];

export async function getProfile(userId: string): Promise<Profile> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) throw handleSupabaseError(error);
  return data;
}

export async function updateProfile(userId: string, updates: ProfileUpdate): Promise<Profile> {
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .single();

  if (error) throw handleSupabaseError(error);
  return data;
}

export async function createProfile(userId: string, profile: ProfileUpdate): Promise<Profile> {
  const { data, error } = await supabase
    .from('profiles')
    .insert([{ id: userId, ...profile }])
    .select()
    .single();

  if (error) throw handleSupabaseError(error);
  return data;
}