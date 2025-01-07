import { PostgrestError } from '@supabase/supabase-js';

export class SupabaseError extends Error {
  constructor(message: string, public code?: string) {
    super(message);
    this.name = 'SupabaseError';
  }
}

export function handleSupabaseError(error: PostgrestError | null): never {
  console.error('Supabase Error:', error);

  if (error?.code === '23505') {
    throw new SupabaseError('This record already exists', 'DUPLICATE_RECORD');
  }

  if (error?.code === '42501') {
    throw new SupabaseError('You do not have permission to perform this action', 'PERMISSION_DENIED');
  }

  throw new SupabaseError(
    error?.message || 'An error occurred while accessing the database'
  );
}