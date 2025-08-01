/*
  # Enhanced User System with Advanced Features

  1. New Tables
    - `user_profiles` - Extended user information with roles and preferences
    - `learning_paths` - User's selected learning paths and progress
    - `skill_assessments` - Track skill development over time
    - `community_posts` - User-generated content and discussions
    - `prompt_templates` - Shared prompt templates marketplace
    - `game_challenges` - Interactive challenges and competitions
    - `user_sessions` - Track device sessions for security
    - `certificates` - Issued certificates and achievements

  2. Enhanced Tables
    - Extended `user_progress` with skill scores and learning analytics
    - Added indexes for better performance

  3. Security
    - Enable RLS on all new tables
    - Add comprehensive policies for data access
*/

-- Extended user profiles
CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role text DEFAULT 'learner' CHECK (role IN ('learner', 'mentor', 'admin', 'content-creator', 'beta-tester')),
  learning_path text,
  preferences jsonb DEFAULT '{}',
  bio text,
  website text,
  social_links jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id)
);

-- Learning paths tracking
CREATE TABLE IF NOT EXISTS learning_paths (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  path_id text NOT NULL,
  started_at timestamptz DEFAULT now(),
  completed_at timestamptz,
  progress_percentage integer DEFAULT 0,
  estimated_completion timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Skill assessments over time
CREATE TABLE IF NOT EXISTS skill_assessments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  skill_type text NOT NULL CHECK (skill_type IN ('creativity', 'precision', 'technicality', 'clarity')),
  score decimal(3,2) NOT NULL CHECK (score >= 0 AND score <= 1),
  assessment_date timestamptz DEFAULT now(),
  lesson_id text,
  improvement_notes text
);

-- Community posts and discussions
CREATE TABLE IF NOT EXISTS community_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  content text NOT NULL,
  post_type text DEFAULT 'discussion' CHECK (post_type IN ('discussion', 'prompt_share', 'challenge', 'question')),
  tags text[] DEFAULT '{}',
  likes_count integer DEFAULT 0,
  replies_count integer DEFAULT 0,
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Prompt templates marketplace
CREATE TABLE IF NOT EXISTS prompt_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  template_content text NOT NULL,
  use_cases text[] DEFAULT '{}',
  tags text[] DEFAULT '{}',
  rating decimal(2,1) DEFAULT 0,
  downloads_count integer DEFAULT 0,
  price decimal(10,2) DEFAULT 0,
  is_public boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Game challenges and competitions
CREATE TABLE IF NOT EXISTS game_challenges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  challenge_type text NOT NULL CHECK (challenge_type IN ('prompt_jumble', 'rapid_prompting', 'hackathon', 'prompt_battle')),
  difficulty text DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
  time_limit integer NOT NULL, -- in seconds
  xp_reward integer DEFAULT 0,
  participants_count integer DEFAULT 0,
  start_date timestamptz DEFAULT now(),
  end_date timestamptz,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- User device sessions for security
CREATE TABLE IF NOT EXISTS user_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  device_name text,
  ip_address inet,
  user_agent text,
  last_active timestamptz DEFAULT now(),
  is_current boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Certificates and achievements
CREATE TABLE IF NOT EXISTS certificates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  certificate_name text NOT NULL,
  certificate_type text NOT NULL,
  tier text NOT NULL,
  issued_date timestamptz DEFAULT now(),
  verification_code text UNIQUE NOT NULL DEFAULT gen_random_uuid()::text,
  metadata jsonb DEFAULT '{}'
);

-- Add skill scores to user_progress
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'user_progress' AND column_name = 'skill_scores'
  ) THEN
    ALTER TABLE user_progress ADD COLUMN skill_scores jsonb DEFAULT '{"creativity": 0, "precision": 0, "technicality": 0, "clarity": 0}';
  END IF;
END $$;

-- Add learning analytics columns
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'user_progress' AND column_name = 'total_study_time'
  ) THEN
    ALTER TABLE user_progress ADD COLUMN total_study_time integer DEFAULT 0; -- in minutes
    ALTER TABLE user_progress ADD COLUMN avg_session_time integer DEFAULT 0; -- in minutes
    ALTER TABLE user_progress ADD COLUMN completion_rate decimal(3,2) DEFAULT 0;
    ALTER TABLE user_progress ADD COLUMN best_streak integer DEFAULT 0;
  END IF;
END $$;

-- Enable Row Level Security on all new tables
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_paths ENABLE ROW LEVEL SECURITY;
ALTER TABLE skill_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE prompt_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_challenges ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;

-- Policies for user_profiles
CREATE POLICY "Users can read own profile"
  ON user_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own profile"
  ON user_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id);

-- Policies for learning_paths
CREATE POLICY "Users can manage own learning paths"
  ON learning_paths FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

-- Policies for skill_assessments
CREATE POLICY "Users can read own assessments"
  ON skill_assessments FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "System can insert assessments"
  ON skill_assessments FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Policies for community_posts
CREATE POLICY "Anyone can read public posts"
  ON community_posts FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can create posts"
  ON community_posts FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Users can update own posts"
  ON community_posts FOR UPDATE
  TO authenticated
  USING (auth.uid() = author_id);

CREATE POLICY "Users can delete own posts"
  ON community_posts FOR DELETE
  TO authenticated
  USING (auth.uid() = author_id);

-- Policies for prompt_templates
CREATE POLICY "Anyone can read public templates"
  ON prompt_templates FOR SELECT
  TO authenticated
  USING (is_public = true OR auth.uid() = author_id);

CREATE POLICY "Users can create templates"
  ON prompt_templates FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Users can update own templates"
  ON prompt_templates FOR UPDATE
  TO authenticated
  USING (auth.uid() = author_id);

-- Policies for game_challenges
CREATE POLICY "Anyone can read active challenges"
  ON game_challenges FOR SELECT
  TO authenticated
  USING (is_active = true);

-- Policies for user_sessions
CREATE POLICY "Users can read own sessions"
  ON user_sessions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own sessions"
  ON user_sessions FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

-- Policies for certificates
CREATE POLICY "Users can read own certificates"
  ON certificates FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "System can issue certificates"
  ON certificates FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_user_profiles_user_id ON user_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_learning_paths_user_id ON learning_paths(user_id);
CREATE INDEX IF NOT EXISTS idx_skill_assessments_user_id ON skill_assessments(user_id);
CREATE INDEX IF NOT EXISTS idx_community_posts_author_id ON community_posts(author_id);
CREATE INDEX IF NOT EXISTS idx_community_posts_created_at ON community_posts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_prompt_templates_author_id ON prompt_templates(author_id);
CREATE INDEX IF NOT EXISTS idx_prompt_templates_category ON prompt_templates(category);
CREATE INDEX IF NOT EXISTS idx_user_sessions_user_id ON user_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_certificates_user_id ON certificates(user_id);

-- Create updated_at trigger function if it doesn't exist
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at columns
CREATE TRIGGER update_user_profiles_updated_at
  BEFORE UPDATE ON user_profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_community_posts_updated_at
  BEFORE UPDATE ON community_posts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_prompt_templates_updated_at
  BEFORE UPDATE ON prompt_templates
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();