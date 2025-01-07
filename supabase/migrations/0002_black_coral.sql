/*
  # Update profiles table and policies

  1. Changes
    - Drop existing policies
    - Recreate profiles table with updated structure
    - Add new RLS policies for better security
    - Add updated_at trigger

  2. Security
    - Enable RLS
    - Add policies for:
      - Viewing profiles (authenticated users)
      - Inserting own profile
      - Updating own profile
*/

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON profiles;

-- Create or update the profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text,
  avatar_url text,
  bio text,
  location text,
  date_preferences jsonb DEFAULT '{"preferred_activities": [], "preferred_locations": [], "max_distance": 30}'::jsonb,
  notification_settings jsonb DEFAULT '{"email_notifications": true, "push_notifications": true, "match_notifications": true, "message_notifications": true}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Create new policies
CREATE POLICY "Profiles are viewable by authenticated users"
  ON profiles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert their own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

-- Create function for handling updated_at
CREATE OR REPLACE FUNCTION handle_updated_at()
RETURNS TRIGGER AS $handle_updated_at$
  BEGIN
    NEW.updated_at = now();
    RETURN NEW;
  END;
$handle_updated_at$ LANGUAGE plpgsql;

-- Create trigger for updated_at
DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION handle_updated_at();