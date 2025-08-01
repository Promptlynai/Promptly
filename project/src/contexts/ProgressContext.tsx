import React, { createContext, useContext, useEffect, useState } from 'react';
import { UserProgress } from '../types';
import { useAuth } from './AuthContext';
import { supabase } from '../lib/supabase';

interface ProgressContextType {
  progress: UserProgress | null;
  loading: boolean;
  updateProgress: (updates: Partial<UserProgress>) => Promise<void>;
  completeLesson: (lessonId: string, xpGained: number) => Promise<void>;
  loseHeart: () => Promise<void>;
  refillHearts: () => Promise<void>;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadProgress();
    } else {
      setProgress(null);
      setLoading(false);
    }
  }, [user]);

  const loadProgress = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('user_progress')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (error && error.code !== 'PGRST116') {
        throw error;
      }

      if (data) {
        setProgress(data);
      } else {
        // Create initial progress
        const initialProgress: Omit<UserProgress, 'id'> = {
          user_id: user.id,
          current_tier: 'beginner',
          current_section: 0,
          current_lesson: 0,
          xp: 0,
          hearts: 5,
          streak_days: 0,
          last_lesson_date: new Date().toISOString(),
          badges: [],
          completed_lessons: [],
          completed_sections: []
        };

        const { data: newProgress, error: createError } = await supabase
          .from('user_progress')
          .insert(initialProgress)
          .select()
          .single();

        if (createError) throw createError;
        setProgress(newProgress);
      }
    } catch (error) {
      console.error('Error loading progress:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateProgress = async (updates: Partial<UserProgress>) => {
    if (!user || !progress) return;

    const updatedProgress = { ...progress, ...updates };
    setProgress(updatedProgress);

    const { error } = await supabase
      .from('user_progress')
      .update(updates)
      .eq('user_id', user.id);

    if (error) {
      console.error('Error updating progress:', error);
      setProgress(progress); // Revert on error
    }
  };

  const completeLesson = async (lessonId: string, xpGained: number) => {
    if (!progress) return;

    const completedLessons = [...progress.completed_lessons];
    if (!completedLessons.includes(lessonId)) {
      completedLessons.push(lessonId);
    }

    await updateProgress({
      completed_lessons: completedLessons,
      xp: progress.xp + xpGained,
      last_lesson_date: new Date().toISOString()
    });
  };

  const loseHeart = async () => {
    if (!progress) return;
    await updateProgress({ hearts: Math.max(0, progress.hearts - 1) });
  };

  const refillHearts = async () => {
    await updateProgress({ hearts: 5 });
  };

  const value = {
    progress,
    loading,
    updateProgress,
    completeLesson,
    loseHeart,
    refillHearts
  };

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
};