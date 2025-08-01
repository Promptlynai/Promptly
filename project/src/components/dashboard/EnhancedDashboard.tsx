import React, { useState } from 'react';
import { useProgress } from '../../contexts/ProgressContext';
import { useAuth } from '../../contexts/AuthContext';
import { ProgressBar } from '../ui/ProgressBar';
import { Badge } from '../ui/Badge';
import { enhancedCourses } from '../../data/enhancedCourses';
import { learningPaths } from '../../data/learningPaths';
import { gameChallenges } from '../../data/gameChallenges';
import { 
  Play, Lock, Trophy, Calendar, Flame, Target, Zap, 
  Users, BookOpen, Award, Clock, TrendingUp, Brain,
  Gamepad2, MessageSquare, Star
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const EnhancedDashboard: React.FC = () => {
  const { progress } = useProgress();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedPath, setSelectedPath] = useState<string | null>(null);

  if (!progress) return <div>Loading...</div>;

  const currentCourse = enhancedCourses.find(c => c.tier === progress.current_tier);
  const totalLessons = currentCourse?.sections.reduce((acc, section) => acc + section.lessons.length, 0) || 1;
  const completedLessons = progress.completed_lessons.length;
  const progressPercentage = (completedLessons / totalLessons) * 100;

  const handleResumeClick = () => {
    navigate(`/course/${progress.current_tier}`);
  };

  const handlePathSelect = (pathId: string) => {
    setSelectedPath(pathId);
    // Here you would update the user's learning path preference
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Welcome Section with Personalization */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-2xl p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}! 👋</h1>
              <p className="text-blue-100 mb-6">
                {progress.streak_days > 0 
                  ? `Amazing ${progress.streak_days}-day streak! Keep the momentum going.`
                  : "Ready to start your prompt engineering journey?"
                }
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">{progress.xp} XP</div>
              <div className="text-sm text-blue-200">Total Experience</div>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <button
              onClick={handleResumeClick}
              className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors flex items-center space-x-2"
            >
              <Play className="w-5 h-5" />
              <span>Continue Learning</span>
            </button>
            <button className="bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/30 transition-colors flex items-center space-x-2">
              <Gamepad2 className="w-5 h-5" />
              <span>Play Challenge</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center">
          <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
            <Trophy className="w-6 h-6 text-green-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{completedLessons}</div>
          <div className="text-sm text-gray-600">Lessons Completed</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center">
          <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
            <Flame className="w-6 h-6 text-orange-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{progress.streak_days}</div>
          <div className="text-sm text-gray-600">Day Streak</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center">
          <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
            <Award className="w-6 h-6 text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{progress.badges.length}</div>
          <div className="text-sm text-gray-600">Badges Earned</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center">
          <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
            <Brain className="w-6 h-6 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {Math.round((progress.skill_scores?.clarity || 0) * 100)}%
          </div>
          <div className="text-sm text-gray-600">Skill Level</div>
        </div>
      </div>

      {/* Learning Path Selection */}
      {!progress.learning_path && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
            <Target className="w-6 h-6 text-blue-600" />
            <span>Choose Your Learning Path</span>
          </h2>
          <p className="text-gray-600 mb-6">
            Select a specialized learning path tailored to your role and goals.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {learningPaths.slice(0, 6).map((path) => (
              <div
                key={path.id}
                className={`
                  border-2 rounded-xl p-4 cursor-pointer transition-all hover:shadow-md
                  ${selectedPath === path.id 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200 hover:border-gray-300'
                  }
                `}
                onClick={() => handlePathSelect(path.id)}
              >
                <div className="text-2xl mb-2">{path.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-1">{path.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{path.description}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{path.estimated_duration}</span>
                  <span className="capitalize">{path.difficulty}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Current Progress */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900 flex items-center space-x-2">
            <BookOpen className="w-6 h-6 text-green-600" />
            <span>Your Progress</span>
          </h2>
          <span className="text-sm text-gray-600">{Math.round(progressPercentage)}% Complete</span>
        </div>
        <ProgressBar progress={progressPercentage} showPercentage className="mb-4" />
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Current Focus</h3>
            <p className="text-gray-600">{currentCourse?.title}</p>
            <p className="text-sm text-gray-500">{currentCourse?.description}</p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Next Milestone</h3>
            <p className="text-gray-600">Complete Section 1</p>
            <p className="text-sm text-gray-500">Unlock advanced prompting techniques</p>
          </div>
        </div>
      </div>

      {/* Game Challenges */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
          <Gamepad2 className="w-6 h-6 text-purple-600" />
          <span>Daily Challenges</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {gameChallenges.slice(0, 4).map((challenge) => (
            <div
              key={challenge.id}
              className="border border-gray-200 rounded-lg p-4 hover:border-purple-300 hover:bg-purple-50 transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900">{challenge.title}</h3>
                <div className="flex items-center space-x-1 text-sm text-purple-600">
                  <Clock className="w-4 h-4" />
                  <span>{Math.floor(challenge.time_limit / 60)}m</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-3">{challenge.description}</p>
              <div className="flex items-center justify-between">
                <span className={`
                  px-2 py-1 rounded-full text-xs font-medium
                  ${challenge.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
                    challenge.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }
                `}>
                  {challenge.difficulty}
                </span>
                <span className="text-sm font-medium text-purple-600">+{challenge.xp_reward} XP</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skill Breakdown */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
          <TrendingUp className="w-6 h-6 text-blue-600" />
          <span>Skill Development</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            {Object.entries(progress.skill_scores || {}).map(([skill, score]) => (
              <div key={skill}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-gray-700 capitalize">{skill}</span>
                  <span className="text-sm text-gray-600">{Math.round(score * 100)}%</span>
                </div>
                <ProgressBar progress={score * 100} />
              </div>
            ))}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Recent Achievements</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Star className="w-4 h-4 text-yellow-500" />
                <span>Completed first lesson</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Flame className="w-4 h-4 text-orange-500" />
                <span>Started learning streak</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Badges Collection */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
          <Award className="w-6 h-6 text-yellow-600" />
          <span>Your Badges</span>
        </h2>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
          <Badge type="first-prompt" earned={progress.badges.includes('first-prompt')} />
          <Badge type="3-day-streak" earned={progress.badges.includes('3-day-streak')} />
          <Badge type="beginner-complete" earned={progress.badges.includes('beginner-complete')} />
          <Badge type="quick-learner" earned={progress.badges.includes('quick-learner')} />
          <Badge type="perfectionist" earned={progress.badges.includes('perfectionist')} />
          <div className="flex flex-col items-center space-y-2">
            <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center">
              <Lock className="w-8 h-8 text-gray-400" />
            </div>
            <span className="text-xs font-medium text-gray-400 text-center">More to unlock</span>
          </div>
        </div>
      </div>

      {/* Community Activity */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
          <MessageSquare className="w-6 h-6 text-green-600" />
          <span>Community Highlights</span>
        </h2>
        <div className="space-y-4">
          <div className="border-l-4 border-blue-400 pl-4">
            <p className="text-sm text-gray-600">
              <strong>Sarah M.</strong> shared an amazing prompt for content creation
            </p>
            <p className="text-xs text-gray-500">2 hours ago</p>
          </div>
          <div className="border-l-4 border-green-400 pl-4">
            <p className="text-sm text-gray-600">
              <strong>Alex K.</strong> completed the Marketing Professional path
            </p>
            <p className="text-xs text-gray-500">5 hours ago</p>
          </div>
          <div className="border-l-4 border-purple-400 pl-4">
            <p className="text-sm text-gray-600">
              New challenge: "AI Writing Assistant Builder" is now live!
            </p>
            <p className="text-xs text-gray-500">1 day ago</p>
          </div>
        </div>
      </div>
    </div>
  );
};