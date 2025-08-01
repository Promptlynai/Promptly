/*
  # Create user progress tracking system

  1. New Tables
    - `user_progress`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `current_tier` (text, user's current learning tier)
      - `current_section` (integer, current section index)
      - `current_lesson` (integer, current lesson index)
      - `xp` (integer, experience points earned)
      - `hearts` (integer, remaining hearts for mistakes)
      - `streak_days` (integer, consecutive days of learning)
      - `last_lesson_date` (timestamp, when user last completed a lesson)
      - `badges` (text array, earned badges)
      - `completed_lessons` (text array, completed lesson IDs)
      - `completed_sections` (text array, completed section IDs)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `user_progress` table
    - Add policies for users to read and update their own progress
*/

CREATE TABLE IF NOT EXISTS user_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  current_tier text DEFAULT 'beginner' NOT NULL,
  current_section integer DEFAULT 0 NOT NULL,
  current_lesson integer DEFAULT 0 NOT NULL,
  xp integer DEFAULT 0 NOT NULL,
  hearts integer DEFAULT 5 NOT NULL,
  streak_days integer DEFAULT 0 NOT NULL,
  last_lesson_date timestamptz DEFAULT now() NOT NULL,
  badges text[] DEFAULT '{}' NOT NULL,
  completed_lessons text[] DEFAULT '{}' NOT NULL,
  completed_sections text[] DEFAULT '{}' NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL,
  UNIQUE(user_id)
);

-- Enable Row Level Security
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can read own progress"
  ON user_progress
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own progress"
  ON user_progress
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own progress"
  ON user_progress
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_user_progress_updated_at
  BEFORE UPDATE ON user_progress
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();