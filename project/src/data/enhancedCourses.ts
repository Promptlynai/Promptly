import { Course } from '../types';

export const enhancedCourses: Course[] = [
  {
    id: 'beginner',
    tier: 'beginner',
    title: 'Foundation Level',
    description: 'Master the fundamentals of prompt engineering',
    estimated_duration: '3-4 weeks',
    difficulty_level: 1,
    locked: false,
    sections: [
      {
        id: 'introduction-to-prompting',
        title: 'Introduction to Prompting',
        description: 'Understand what prompting is and how AI models work',
        estimated_duration: '1 week',
        locked: false,
        lessons: [
          {
            id: 'what-is-prompt-engineering',
            title: 'What is Prompt Engineering?',
            description: 'Learn the fundamentals of communicating with AI',
            estimated_duration: '5 minutes',
            lesson_type: 'theory',
            xp_reward: 50,
            content: {
              concept: 'What is Prompt Engineering?',
              explanation: 'Prompt engineering is the art and science of crafting instructions that help AI models understand exactly what you want them to do. Think of it as learning a new language - the language of AI communication.',
              examples: [
                'Basic: "Write about dogs" → AI gives generic response',
                'Engineered: "Write a 200-word article about golden retrievers for dog owners, focusing on their temperament and care needs" → AI gives targeted, useful response'
              ],
              tips: [
                'Be specific about what you want',
                'Include context about your audience',
                'Specify the format and length you need'
              ],
              model_specific_notes: [
                {
                  model: 'gpt-4',
                  note: 'GPT-4 excels at following complex, multi-step instructions',
                  example: 'You can give it detailed role-playing scenarios'
                },
                {
                  model: 'claude-3',
                  note: 'Claude is particularly good at maintaining context in long conversations',
                  example: 'Great for iterative writing and editing tasks'
                }
              ]
            },
            questions: [
              {
                id: 'q1',
                type: 'multiple_choice',
                question: 'What is the main goal of prompt engineering?',
                options: [
                  'To make AI models faster',
                  'To help AI understand exactly what you want',
                  'To reduce AI costs',
                  'To replace human creativity'
                ],
                correct_answer: 'To help AI understand exactly what you want',
                explanation: 'Prompt engineering is about clear communication - helping AI models understand your specific needs and context.',
                difficulty: 'easy',
                skill_focus: 'clarity'
              },
              {
                id: 'q2',
                type: 'prompt_evaluation',
                question: 'Which prompt would likely produce better results for creating a business email?',
                options: [
                  '"Write an email"',
                  '"Write a professional email to a client about project delays, maintaining a positive tone and offering solutions"',
                  '"Email about delays"',
                  '"Business communication"'
                ],
                correct_answer: '"Write a professional email to a client about project delays, maintaining a positive tone and offering solutions"',
                explanation: 'Specific prompts with clear context, tone, and purpose produce much better results.',
                difficulty: 'medium',
                skill_focus: 'precision'
              }
            ]
          },
          {
            id: 'ai-models-comparison',
            title: 'Understanding AI Models',
            description: 'Learn the differences between GPT, Claude, and Gemini',
            estimated_duration: '7 minutes',
            lesson_type: 'interactive',
            xp_reward: 60,
            content: {
              concept: 'AI Model Differences',
              explanation: 'Different AI models have unique strengths and characteristics. Understanding these differences helps you choose the right tool for each task.',
              examples: [
                'GPT-4: Best for creative writing and complex reasoning',
                'Claude: Excellent for analysis and maintaining context',
                'Gemini: Strong at multimodal tasks and real-time information'
              ],
              interactive_elements: [
                {
                  type: 'model_comparison',
                  config: {
                    prompt: 'Explain quantum computing in simple terms',
                    models: ['gpt-4', 'claude-3', 'gemini-1.5']
                  }
                }
              ]
            },
            model_comparisons: [
              {
                prompt: 'Write a creative story about a time-traveling cat',
                models: [
                  {
                    name: 'GPT-4',
                    response: 'Whiskers had always been an ordinary tabby cat until the day he discovered the mysterious clockwork collar in his owner\'s attic...',
                    tokens_used: 150,
                    cost_estimate: 0.003
                  },
                  {
                    name: 'Claude-3',
                    response: 'The peculiar thing about Professor Mittens wasn\'t his PhD in theoretical physics, but rather his ability to leap between centuries...',
                    tokens_used: 145,
                    cost_estimate: 0.0025
                  }
                ]
              }
            ],
            questions: [
              {
                id: 'q1',
                type: 'multiple_choice',
                question: 'Which AI model is typically best for creative writing tasks?',
                options: ['GPT-4', 'Claude-3', 'Gemini', 'All are equally good'],
                correct_answer: 'GPT-4',
                explanation: 'GPT-4 has shown particular strength in creative and imaginative tasks.',
                difficulty: 'easy',
                skill_focus: 'technicality'
              }
            ]
          }
        ],
        project: {
          id: 'first-prompt-project',
          title: 'Create Your First Professional Prompt Collection',
          description: 'Build a set of 5 prompts for different professional scenarios',
          estimated_duration: '30 minutes',
          difficulty: 'beginner',
          use_case: 'Professional Communication',
          xp_reward: 150,
          steps: [
            {
              id: 'step1',
              title: 'Email Writing Prompt',
              description: 'Create a prompt for writing professional emails',
              example: '"Write a professional email to [recipient] about [topic], maintaining a [tone] tone and including [specific elements]"',
              validation_criteria: ['Includes recipient context', 'Specifies tone', 'Mentions specific elements needed']
            },
            {
              id: 'step2',
              title: 'Social Media Prompt',
              description: 'Design a prompt for social media content creation',
              example: '"Create a [platform] post for [audience] about [topic], using [style] and including relevant hashtags"'
            },
            {
              id: 'step3',
              title: 'Meeting Summary Prompt',
              description: 'Build a prompt for summarizing meeting notes',
              example: '"Summarize these meeting notes into key decisions, action items, and next steps, formatted as a professional report"'
            }
          ]
        }
      },
      {
        id: 'prompt-anatomy',
        title: 'Anatomy of Great Prompts',
        description: 'Learn the building blocks of effective prompts',
        estimated_duration: '1 week',
        locked: true,
        lessons: [
          {
            id: 'prompt-structure',
            title: 'Prompt Structure & Components',
            description: 'Master the essential elements of well-crafted prompts',
            estimated_duration: '6 minutes',
            lesson_type: 'theory',
            xp_reward: 55,
            content: {
              concept: 'Prompt Structure',
              explanation: 'Great prompts have four key components: Role (who the AI should be), Context (background information), Task (what to do), and Format (how to present it). This RCTF framework ensures comprehensive communication.',
              examples: [
                'Role: "You are a marketing expert"',
                'Context: "For a sustainable fashion startup targeting millennials"',
                'Task: "Create social media captions"',
                'Format: "In 3 variations, each under 280 characters with relevant hashtags"'
              ],
              tips: [
                'Start with role assignment for better context',
                'Provide relevant background information',
                'Be specific about the desired output format',
                'Include constraints like length or style'
              ]
            },
            questions: [
              {
                id: 'q1',
                type: 'multiple_choice',
                question: 'What does the RCTF framework stand for?',
                options: [
                  'Role, Context, Task, Format',
                  'Request, Create, Test, Finalize',
                  'Read, Comprehend, Think, Formulate',
                  'Reason, Calculate, Transform, Format'
                ],
                correct_answer: 'Role, Context, Task, Format',
                explanation: 'RCTF helps structure prompts with Role assignment, Context provision, Task specification, and Format requirements.',
                difficulty: 'easy',
                skill_focus: 'precision'
              }
            ]
          }
        ],
        project: {
          id: 'prompt-anatomy-project',
          title: 'Build a Prompt Template Library',
          description: 'Create reusable prompt templates using the RCTF framework',
          estimated_duration: '45 minutes',
          difficulty: 'beginner',
          use_case: 'Template Creation',
          xp_reward: 200,
          steps: [
            {
              id: 'step1',
              title: 'Analyze Existing Prompts',
              description: 'Break down 3 example prompts using the RCTF framework'
            },
            {
              id: 'step2',
              title: 'Create Template Structure',
              description: 'Design a reusable template format with placeholders'
            },
            {
              id: 'step3',
              title: 'Test and Refine',
              description: 'Test your templates with different inputs and refine them'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'intermediate',
    tier: 'intermediate',
    title: 'Control & Creativity',
    description: 'Advanced techniques for precise AI control',
    estimated_duration: '4-5 weeks',
    difficulty_level: 2,
    locked: true,
    sections: [
      {
        id: 'advanced-structures',
        title: 'Advanced Prompt Structures',
        description: 'Master complex prompting patterns and techniques',
        estimated_duration: '1.5 weeks',
        locked: false,
        lessons: [
          {
            id: 'few-shot-prompting',
            title: 'Few-Shot Prompting Mastery',
            description: 'Learn to guide AI with strategic examples',
            estimated_duration: '8 minutes',
            lesson_type: 'interactive',
            xp_reward: 75,
            content: {
              concept: 'Few-Shot Prompting',
              explanation: 'Few-shot prompting involves providing the AI with examples of the desired input-output pattern. This technique dramatically improves consistency and quality by showing rather than just telling.',
              examples: [
                'Zero-shot: "Classify the sentiment" → Inconsistent results',
                'Few-shot: "Classify sentiment:\nText: "I love this!" → Positive\nText: "This is terrible" → Negative\nText: "It\'s okay" → Neutral\nText: "Amazing product!" → ?"'
              ],
              interactive_elements: [
                {
                  type: 'prompt_input',
                  config: {
                    task: 'Create a few-shot prompt for email tone classification',
                    examples_needed: 3
                  }
                }
              ]
            },
            questions: [
              {
                id: 'q1',
                type: 'prompt_fix',
                question: 'Fix this prompt to use proper few-shot technique: "Classify these customer reviews as positive or negative"',
                correct_answer: 'Classify customer reviews:\nReview: "Great service, very happy!" → Positive\nReview: "Terrible experience, would not recommend" → Negative\nReview: "Average quality, nothing special" → Neutral\nReview: "[USER INPUT]" → ?',
                explanation: 'Few-shot prompts need clear examples showing the input-output pattern you want the AI to follow.',
                difficulty: 'medium',
                skill_focus: 'precision'
              }
            ]
          }
        ],
        project: {
          id: 'advanced-structures-project',
          title: 'Build a Customer Service AI Assistant',
          description: 'Create a sophisticated prompt system for handling customer inquiries',
          estimated_duration: '1 hour',
          difficulty: 'intermediate',
          use_case: 'Customer Service Automation',
          xp_reward: 250,
          steps: [
            {
              id: 'step1',
              title: 'Design Response Categories',
              description: 'Define different types of customer inquiries and appropriate responses'
            },
            {
              id: 'step2',
              title: 'Create Few-Shot Examples',
              description: 'Build example conversations for each category'
            },
            {
              id: 'step3',
              title: 'Add Escalation Logic',
              description: 'Include prompts for when to escalate to human agents'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'advanced',
    tier: 'advanced',
    title: 'Optimization & Automation',
    description: 'Master prompt workflows and AI automation',
    estimated_duration: '5-6 weeks',
    difficulty_level: 3,
    locked: true,
    sections: []
  }
];