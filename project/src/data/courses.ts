import { Course } from '../types';

export const courses: Course[] = [
  {
    id: 'beginner',
    tier: 'beginner',
    title: 'Beginner Tier',
    description: 'Master the fundamentals of prompt engineering',
    locked: false,
    sections: [
      {
        id: 'prompt-basics',
        title: 'Prompt Basics',
        description: 'Learn what prompts are and why they matter',
        locked: false,
        lessons: [
          {
            id: 'what-is-prompt',
            title: 'What is a Prompt?',
            description: 'Understanding the foundation of AI communication',
            xp_reward: 50,
            content: {
              concept: 'What is a Prompt?',
              explanation: 'A prompt is an instruction or question you give to an AI system to get a desired response. Think of it as a conversation starter that guides the AI to understand what you want.',
              examples: [
                'Simple: "Write a summary of climate change"',
                'Detailed: "Write a 200-word summary of climate change impacts for high school students"',
                'Creative: "Explain climate change as if you\'re a friendly scientist talking to a 10-year-old"'
              ],
              tips: [
                'Be specific about what you want',
                'Include context when helpful',
                'Consider your audience'
              ]
            },
            questions: [
              {
                id: 'q1',
                type: 'multiple_choice',
                question: 'What is a prompt in AI?',
                options: [
                  'A type of computer program',
                  'An instruction or question given to an AI',
                  'A response from an AI system',
                  'A way to turn off AI'
                ],
                correct_answer: 'An instruction or question given to an AI',
                explanation: 'A prompt is your input to the AI - it\'s how you communicate what you want the AI to do or respond to.'
              },
              {
                id: 'q2',
                type: 'multiple_choice',
                question: 'Which prompt is more likely to get a better response?',
                options: [
                  '"Write something"',
                  '"Write a blog post"',
                  '"Write a 500-word blog post about healthy eating for busy professionals"',
                  '"Blog post please"'
                ],
                correct_answer: '"Write a 500-word blog post about healthy eating for busy professionals"',
                explanation: 'More specific prompts with clear details help AI understand exactly what you want.'
              }
            ]
          },
          {
            id: 'anatomy-good-prompt',
            title: 'Anatomy of a Good Prompt',
            description: 'The key components that make prompts effective',
            xp_reward: 50,
            content: {
              concept: 'Anatomy of a Good Prompt',
              explanation: 'Great prompts have three key components: Context (background info), Task (what you want), and Format (how you want it delivered).',
              examples: [
                'Context: "You are a marketing expert" + Task: "Create social media captions" + Format: "In under 280 characters"',
                'Context: "For a college presentation" + Task: "Explain quantum computing" + Format: "Using simple analogies"'
              ],
              tips: [
                'Always include what you want (the task)',
                'Add context when it helps',
                'Specify the format or style you need'
              ]
            },
            questions: [
              {
                id: 'q1',
                type: 'multiple_choice',
                question: 'What are the three key components of a good prompt?',
                options: [
                  'Question, Answer, Feedback',
                  'Context, Task, Format',
                  'Input, Output, Result',
                  'Start, Middle, End'
                ],
                correct_answer: 'Context, Task, Format',
                explanation: 'Context provides background, Task specifies what you want, and Format indicates how you want it delivered.'
              }
            ]
          }
        ],
        project: {
          id: 'first-prompt-project',
          title: 'Create Your First Professional Prompt',
          description: 'Apply what you\'ve learned to create a prompt for generating LinkedIn posts',
          xp_reward: 100,
          steps: [
            {
              id: 'step1',
              title: 'Define Your Context',
              description: 'Think about who you are and what industry you\'re in',
              example: '"You are a content creator helping small business owners"'
            },
            {
              id: 'step2',
              title: 'Specify Your Task',
              description: 'Clearly state what you want the AI to create',
              example: '"Create a LinkedIn post about the importance of customer service"'
            },
            {
              id: 'step3',
              title: 'Add Format Requirements',
              description: 'Specify length, tone, and any special requirements',
              example: '"Keep it under 300 words, professional but friendly tone, include 3 relevant hashtags"'
            }
          ]
        }
      },
      {
        id: 'prompt-types',
        title: 'Types of Prompts',
        description: 'Explore different prompting techniques',
        locked: true,
        lessons: [
          {
            id: 'zero-shot-prompts',
            title: 'Zero-Shot Prompts',
            description: 'Getting results without examples',
            xp_reward: 50,
            content: {
              concept: 'Zero-Shot Prompts',
              explanation: 'Zero-shot prompts ask the AI to perform a task without providing any examples. The AI relies on its training to understand and complete the request.',
              examples: [
                '"Translate this to Spanish: Hello, how are you?"',
                '"Summarize the main benefits of exercise"',
                '"Write a haiku about autumn"'
              ]
            },
            questions: [
              {
                id: 'q1',
                type: 'multiple_choice',
                question: 'What is a zero-shot prompt?',
                options: [
                  'A prompt with no words',
                  'A prompt that asks for examples',
                  'A prompt without providing examples',
                  'A prompt that doesn\'t work'
                ],
                correct_answer: 'A prompt without providing examples',
                explanation: 'Zero-shot means you ask the AI to do something without showing it examples first.'
              }
            ]
          }
        ],
        project: {
          id: 'prompt-types-project',
          title: 'Practice Different Prompt Types',
          description: 'Create prompts using different techniques',
          xp_reward: 100,
          steps: [
            {
              id: 'step1',
              title: 'Create a Zero-Shot Prompt',
              description: 'Write a prompt that asks for something without examples'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'intermediate',
    tier: 'intermediate',
    title: 'Intermediate Tier',
    description: 'Advanced techniques and strategies',
    locked: true,
    sections: []
  },
  {
    id: 'advanced',
    tier: 'advanced',
    title: 'Advanced Tier',
    description: 'Expert-level prompt engineering',
    locked: true,
    sections: []
  }
];