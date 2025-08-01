import React from 'react';
import { useProgress } from '../../contexts/ProgressContext';
import { ProgressBar } from '../ui/ProgressBar';
import { Badge } from '../ui/Badge';
import { courses } from '../../data/courses';
import { Play, Lock, Trophy, Calendar, Flame } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Dashboard: React.FC = () => {
  const { progress } = useProgress();
  const navigate = useNavigate();

  if (!progress) return <div>Loading...</div>;

  const currentCourse = courses.find(c => c.tier === progress.current_tier);
  const totalLessons = currentCourse?.sections.reduce((acc, section) => acc + section.lessons.length, 0) || 1;
  const completedLessons = progress.completed_lessons.length;
  const progressPercentage = (completedLessons / totalLessons) * 100;

  const handleResumeClick = () => {
    navigate(`/course/${progress.current_tier}`);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-8">
        <h1 className="text-3xl font-bold mb-2">Welcome back!</h1>
        <p className="text-blue-100 mb-6">Ready to continue your prompt engineering journey?</p>
        
        <button
          onClick={handleResumeClick}
          className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors flex items-center space-x-2"
        >
          <Play className="w-5 h-5" />
          <span>Resume Learning</span>
        </button>
      </div>

      {/* Progress Overview */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-green-100 p-2 rounded-lg">
              <Trophy className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Progress</h3>
              <p className="text-sm text-gray-600">{completedLessons} of {totalLessons} lessons</p>
            </div>
          </div>
          <ProgressBar progress={progressPercentage} showPercentage />
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-orange-100 p-2 rounded-lg">
              <Flame className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Streak</h3>
              <p className="text-sm text-gray-600">Keep it going!</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-orange-600">{progress.streak_days} days</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-purple-100 p-2 rounded-lg">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Last Session</h3>
              <p className="text-sm text-gray-600">Stay consistent</p>
            </div>
          </div>
          <div className="text-sm text-gray-700">
            {new Date(progress.last_lesson_date).toLocaleDateString()}
          </div>
        </div>
      </div>

      {/* Badges Section */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Your Badges</h2>
        <div className="grid grid-cols-3 md:grid-cols-5 gap-6">
          <Badge type="first-prompt" earned={progress.badges.includes('first-prompt')} />
          <Badge type="3-day-streak" earned={progress.badges.includes('3-day-streak')} />
          <Badge type="beginner-complete" earned={progress.badges.includes('beginner-complete')} />
          <Badge type="quick-learner" earned={progress.badges.includes('quick-learner')} />
          <Badge type="perfectionist" earned={progress.badges.includes('perfectionist')} />
        </div>
      </div>

      {/* Course Selection */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Learning Paths</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {courses.map((course) => (
            <div
              key={course.id}
              className={`
                border-2 rounded-xl p-6 transition-all cursor-pointer
                ${course.locked 
                  ? 'border-gray-200 bg-gray-50 opacity-60' 
                  : 'border-blue-200 bg-blue-50 hover:border-blue-300'
                }
              `}
              onClick={() => !course.locked && navigate(`/course/${course.tier}`)}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900">{course.title}</h3>
                {course.locked && <Lock className="w-5 h-5 text-gray-400" />}
              </div>
              <p className="text-sm text-gray-600 mb-4">{course.description}</p>
              {course.tier === progress.current_tier && (
                <div className="text-xs text-blue-600 font-medium">Currently Learning</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};