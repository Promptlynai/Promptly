import React from 'react';
import { Award, Flame, Star, Trophy, Target, Zap } from 'lucide-react';

interface BadgeProps {
  type: string;
  size?: 'sm' | 'md' | 'lg';
  earned?: boolean;
}

const badgeConfig = {
  'first-prompt': { icon: Target, label: 'First Prompt', color: 'from-blue-400 to-blue-600' },
  '3-day-streak': { icon: Flame, label: '3-Day Streak', color: 'from-orange-400 to-red-500' },
  'beginner-complete': { icon: Trophy, label: 'Beginner Complete', color: 'from-yellow-400 to-orange-500' },
  'quick-learner': { icon: Zap, label: 'Quick Learner', color: 'from-purple-400 to-purple-600' },
  'perfectionist': { icon: Star, label: 'Perfectionist', color: 'from-green-400 to-green-600' }
};

export const Badge: React.FC<BadgeProps> = ({ type, size = 'md', earned = true }) => {
  const config = badgeConfig[type as keyof typeof badgeConfig];
  if (!config) return null;

  const { icon: Icon, label, color } = config;
  
  const sizeClasses = {
    sm: 'w-12 h-12 text-sm',
    md: 'w-16 h-16 text-base',
    lg: 'w-20 h-20 text-lg'
  };

  const iconSizes = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10'
  };

  return (
    <div className="flex flex-col items-center space-y-2">
      <div className={`
        ${sizeClasses[size]} 
        rounded-full flex items-center justify-center
        ${earned 
          ? `bg-gradient-to-br ${color} text-white shadow-lg` 
          : 'bg-gray-200 text-gray-400'
        }
        transition-all duration-300
      `}>
        <Icon className={iconSizes[size]} />
      </div>
      <span className={`text-xs font-medium text-center ${earned ? 'text-gray-700' : 'text-gray-400'}`}>
        {label}
      </span>
    </div>
  );
};