import React from 'react';
import { useProgress } from '../../contexts/ProgressContext';
import { ProgressBar } from '../ui/ProgressBar';
import { 
  TrendingUp, Calendar, Target, Brain, Clock, Award,
  BarChart3, PieChart, Activity, Users
} from 'lucide-react';

export const AnalyticsDashboard: React.FC = () => {
  const { progress } = useProgress();

  if (!progress) return <div>Loading...</div>;

  // Mock analytics data
  const weeklyProgress = [
    { day: 'Mon', lessons: 2, xp: 100 },
    { day: 'Tue', lessons: 3, xp: 150 },
    { day: 'Wed', lessons: 1, xp: 50 },
    { day: 'Thu', lessons: 4, xp: 200 },
    { day: 'Fri', lessons: 2, xp: 100 },
    { day: 'Sat', lessons: 3, xp: 150 },
    { day: 'Sun', lessons: 1, xp: 50 }
  ];

  const skillBreakdown = [
    { skill: 'Clarity', score: 85, improvement: '+12%' },
    { skill: 'Creativity', score: 72, improvement: '+8%' },
    { skill: 'Precision', score: 90, improvement: '+15%' },
    { skill: 'Technicality', score: 68, improvement: '+5%' }
  ];

  const learningStats = {
    totalTime: '24h 32m',
    avgSessionTime: '18m',
    completionRate: 87,
    streakRecord: 12
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Learning Analytics</h1>
        <p className="text-gray-600">Track your progress and identify areas for improvement</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3 mb-2">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Clock className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{learningStats.totalTime}</div>
              <div className="text-sm text-gray-600">Total Learning Time</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3 mb-2">
            <div className="bg-green-100 p-2 rounded-lg">
              <Target className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{learningStats.completionRate}%</div>
              <div className="text-sm text-gray-600">Completion Rate</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3 mb-2">
            <div className="bg-purple-100 p-2 rounded-lg">
              <Activity className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{learningStats.avgSessionTime}</div>
              <div className="text-sm text-gray-600">Avg Session</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3 mb-2">
            <div className="bg-orange-100 p-2 rounded-lg">
              <Award className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{learningStats.streakRecord}</div>
              <div className="text-sm text-gray-600">Best Streak</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Weekly Progress Chart */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center space-x-2 mb-6">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-900">Weekly Progress</h2>
          </div>
          
          <div className="space-y-4">
            {weeklyProgress.map((day, index) => (
              <div key={day.day} className="flex items-center space-x-4">
                <div className="w-12 text-sm font-medium text-gray-600">{day.day}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-700">{day.lessons} lessons</span>
                    <span className="text-sm font-medium text-blue-600">{day.xp} XP</span>
                  </div>
                  <ProgressBar progress={(day.lessons / 5) * 100} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skill Breakdown */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center space-x-2 mb-6">
            <Brain className="w-5 h-5 text-purple-600" />
            <h2 className="text-lg font-semibold text-gray-900">Skill Development</h2>
          </div>
          
          <div className="space-y-6">
            {skillBreakdown.map((skill) => (
              <div key={skill.skill}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">{skill.skill}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-900">{skill.score}%</span>
                    <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">
                      {skill.improvement}
                    </span>
                  </div>
                </div>
                <ProgressBar progress={skill.score} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Learning Patterns */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-8">
        <div className="flex items-center space-x-2 mb-6">
          <TrendingUp className="w-5 h-5 text-green-600" />
          <h2 className="text-lg font-semibold text-gray-900">Learning Patterns</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl mb-2">🌅</div>
            <div className="font-semibold text-gray-900">Best Time</div>
            <div className="text-sm text-gray-600">9:00 AM - 11:00 AM</div>
            <div className="text-xs text-green-600 mt-1">+23% better performance</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl mb-2">📚</div>
            <div className="font-semibold text-gray-900">Preferred Style</div>
            <div className="text-sm text-gray-600">Interactive Lessons</div>
            <div className="text-xs text-blue-600 mt-1">87% completion rate</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl mb-2">🎯</div>
            <div className="font-semibold text-gray-900">Strong Area</div>
            <div className="text-sm text-gray-600">Prompt Structure</div>
            <div className="text-xs text-purple-600 mt-1">95% accuracy</div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">📈 Personalized Recommendations</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-2">Focus Area</h3>
            <p className="text-sm text-gray-600 mb-2">
              Your creativity scores could use improvement. Try the "Creative Prompting" challenges.
            </p>
            <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
              Start Creative Challenges →
            </button>
          </div>
          
          <div className="bg-white rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-2">Optimal Schedule</h3>
            <p className="text-sm text-gray-600 mb-2">
              You learn best in the morning. Consider scheduling 20-minute sessions at 9 AM.
            </p>
            <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
              Set Learning Reminder →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};