import { GameChallenge } from '../types';

export const gameChallenges: GameChallenge[] = [
  {
    id: 'prompt-jumble-1',
    type: 'prompt_jumble',
    title: 'Fix the Broken Email Prompt',
    description: 'Rearrange and fix this jumbled prompt to create a professional email',
    time_limit: 300, // 5 minutes
    difficulty: 'easy',
    xp_reward: 100,
    participants: 0
  },
  {
    id: 'rapid-prompting-1',
    type: 'rapid_prompting',
    title: 'Speed Prompting Challenge',
    description: 'Create 5 different prompts for various scenarios in under 3 minutes',
    time_limit: 180, // 3 minutes
    difficulty: 'medium',
    xp_reward: 150,
    participants: 0
  },
  {
    id: 'hackathon-marketing',
    type: 'hackathon',
    title: 'Marketing Campaign Builder',
    description: 'Build a complete prompt system for a product launch campaign',
    time_limit: 1800, // 30 minutes
    difficulty: 'hard',
    xp_reward: 300,
    participants: 0
  },
  {
    id: 'prompt-battle-1',
    type: 'prompt_battle',
    title: 'Creative Writing Showdown',
    description: 'Create the most engaging story prompt - community votes for the winner',
    time_limit: 600, // 10 minutes
    difficulty: 'medium',
    xp_reward: 200,
    participants: 0
  }
];