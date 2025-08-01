import React from 'react';
import { Heart } from 'lucide-react';

interface HeartsProps {
  current: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
}

export const Hearts: React.FC<HeartsProps> = ({ current, max = 5, size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  return (
    <div className="flex items-center space-x-1">
      {Array.from({ length: max }, (_, i) => (
        <Heart
          key={i}
          className={`
            ${sizeClasses[size]}
            ${i < current 
              ? 'fill-red-500 text-red-500' 
              : 'fill-gray-200 text-gray-200'
            }
            transition-colors duration-200
          `}
        />
      ))}
      <span className="ml-2 text-sm font-medium text-gray-600">
        {current}/{max}
      </span>
    </div>
  );
};