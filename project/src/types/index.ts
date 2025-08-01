export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  role: 'learner' | 'mentor' | 'admin' | 'content-creator' | 'beta-tester';
  created_at: string;
  last_login?: string;
  device_sessions?: DeviceSession[];
}

export interface DeviceSession {
  id: string;
  device_name: string;
  ip_address: string;
  last_active: string;
  is_current: boolean;
}

export interface UserProgress {
  id: string;
  user_id: string;
  current_tier: 'beginner' | 'intermediate' | 'advanced';
  current_section: number;
  current_lesson: number;
  xp: number;
  hearts: number;
  streak_days: number;
  last_lesson_date: string;
  badges: string[];
  completed_lessons: string[];
  completed_sections: string[];
  skill_scores: SkillScores;
  learning_path?: string;
  certificates: Certificate[];
}

export interface SkillScores {
  creativity: number;
  precision: number;
  technicality: number;
  clarity: number;
}

export interface Certificate {
  id: string;
  name: string;
  tier: string;
  issued_date: string;
  verification_url: string;
}

export interface Course {
  id: string;
  tier: 'beginner' | 'intermediate' | 'advanced';
  title: string;
  description: string;
  sections: Section[];
  locked: boolean;
  learning_path?: string;
  estimated_duration: string;
  difficulty_level: number;
}

export interface Section {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
  project: Project;
  locked: boolean;
  estimated_duration: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  content: LessonContent;
  questions: Question[];
  challenge?: Challenge;
  xp_reward: number;
  estimated_duration: string;
  lesson_type: 'theory' | 'interactive' | 'playground' | 'evaluation';
  model_comparisons?: ModelComparison[];
}

export interface LessonContent {
  concept: string;
  explanation: string;
  examples: string[];
  tips?: string[];
  interactive_elements?: InteractiveElement[];
  model_specific_notes?: ModelNote[];
}

export interface InteractiveElement {
  type: 'prompt_input' | 'model_comparison' | 'token_counter';
  config: any;
}

export interface ModelNote {
  model: 'gpt-4' | 'claude-3' | 'gemini-1.5';
  note: string;
  example?: string;
}

export interface ModelComparison {
  prompt: string;
  models: {
    name: string;
    response: string;
    tokens_used: number;
    cost_estimate: number;
  }[];
}

export interface Question {
  id: string;
  type: 'multiple_choice' | 'fill_blank' | 'true_false' | 'prompt_evaluation' | 'prompt_fix';
  question: string;
  options?: string[];
  correct_answer: string;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  skill_focus: 'creativity' | 'precision' | 'technicality' | 'clarity';
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  prompt_template: string;
  success_criteria: string[];
  evaluation_type: 'ai_graded' | 'peer_review' | 'self_assessment';
  time_limit?: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  steps: ProjectStep[];
  xp_reward: number;
  estimated_duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  use_case: string;
}

export interface ProjectStep {
  id: string;
  title: string;
  description: string;
  example?: string;
  validation_criteria?: string[];
}

export interface PromptTemplate {
  id: string;
  title: string;
  description: string;
  category: string;
  template: string;
  use_cases: string[];
  author_id: string;
  rating: number;
  downloads: number;
  price?: number;
}

export interface GameChallenge {
  id: string;
  type: 'prompt_jumble' | 'rapid_prompting' | 'hackathon' | 'prompt_battle';
  title: string;
  description: string;
  time_limit: number;
  difficulty: 'easy' | 'medium' | 'hard';
  xp_reward: number;
  participants?: number;
}

export interface CommunityPost {
  id: string;
  author_id: string;
  author_name: string;
  title: string;
  content: string;
  type: 'discussion' | 'prompt_share' | 'challenge' | 'question';
  tags: string[];
  likes: number;
  replies: number;
  created_at: string;
}

export interface LearningPath {
  id: string;
  name: string;
  description: string;
  target_role: string;
  courses: string[];
  estimated_duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  icon: string;
}

export interface AnalyticsData {
  user_progress: {
    lessons_completed: number;
    xp_earned: number;
    streak_days: number;
    skill_improvement: SkillScores;
  };
  platform_stats: {
    total_users: number;
    active_users: number;
    completion_rates: { [key: string]: number };
    popular_paths: string[];
  };
}