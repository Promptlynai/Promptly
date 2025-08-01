import { LearningPath } from '../types';

export const learningPaths: LearningPath[] = [
  {
    id: 'marketer',
    name: 'Marketing Professional',
    description: 'Master prompts for content creation, copywriting, and campaign optimization',
    target_role: 'Marketer',
    courses: ['beginner', 'marketing-specialist', 'content-creator'],
    estimated_duration: '6-8 weeks',
    difficulty: 'beginner',
    icon: '📈'
  },
  {
    id: 'developer',
    name: 'Software Developer',
    description: 'Learn to use AI for code generation, debugging, and technical documentation',
    target_role: 'Developer',
    courses: ['beginner', 'developer-tools', 'ai-automation'],
    estimated_duration: '8-10 weeks',
    difficulty: 'intermediate',
    icon: '👨‍💻'
  },
  {
    id: 'researcher',
    name: 'Researcher & Analyst',
    description: 'Optimize prompts for research, data analysis, and report generation',
    target_role: 'Researcher',
    courses: ['beginner', 'research-methods', 'data-analysis'],
    estimated_duration: '7-9 weeks',
    difficulty: 'intermediate',
    icon: '🔬'
  },
  {
    id: 'entrepreneur',
    name: 'Solopreneur',
    description: 'Use AI to scale your business operations and automate workflows',
    target_role: 'Entrepreneur',
    courses: ['beginner', 'business-automation', 'productivity'],
    estimated_duration: '5-7 weeks',
    difficulty: 'beginner',
    icon: '🚀'
  },
  {
    id: 'finance',
    name: 'Finance Professional',
    description: 'Apply AI for financial analysis, compliance, and client communication',
    target_role: 'Finance/CA Professional',
    courses: ['beginner', 'finance-specialist', 'compliance-tools'],
    estimated_duration: '6-8 weeks',
    difficulty: 'intermediate',
    icon: '💼'
  },
  {
    id: 'educator',
    name: 'Educator & Coach',
    description: 'Create engaging educational content and personalized learning experiences',
    target_role: 'Educator',
    courses: ['beginner', 'education-tools', 'content-creation'],
    estimated_duration: '5-6 weeks',
    difficulty: 'beginner',
    icon: '🎓'
  }
];