import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProgress } from '../../contexts/ProgressContext';
import { courses } from '../../data/courses';
import { Play, Lock, CheckCircle, Clock } from 'lucide-react';

export const CoursePage: React.FC = () => {
  const { tier } = useParams<{ tier: string }>();
  const navigate = useNavigate();
  const { progress } = useProgress();

  const course = courses.find(c => c.tier === tier);
  
  if (!course) {
    return <div>Course not found</div>;
  }

  const isLessonCompleted = (lessonId: string) => {
    return progress?.completed_lessons.includes(lessonId) || false;
  };

  const isSectionUnlocked = (sectionIndex: number) => {
    if (sectionIndex === 0) return true;
    const previousSection = course.sections[sectionIndex - 1];
    return previousSection.lessons.every(lesson => isLessonCompleted(lesson.id));
  };

  const isLessonUnlocked = (sectionIndex: number, lessonIndex: number) => {
    if (!isSectionUnlocked(sectionIndex)) return false;
    if (lessonIndex === 0) return true;
    const previousLesson = course.sections[sectionIndex].lessons[lessonIndex - 1];
    return isLessonCompleted(previousLesson.id);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{course.title}</h1>
        <p className="text-gray-600">{course.description}</p>
      </div>

      <div className="space-y-8">
        {course.sections.map((section, sectionIndex) => {
          const sectionUnlocked = isSectionUnlocked(sectionIndex);
          
          return (
            <div key={section.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className={`p-6 ${sectionUnlocked ? 'bg-blue-50' : 'bg-gray-50'}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
                      <span>{section.title}</span>
                      {!sectionUnlocked && <Lock className="w-5 h-5 text-gray-400" />}
                    </h2>
                    <p className="text-gray-600 mt-1">{section.description}</p>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <div className="space-y-3">
                  {section.lessons.map((lesson, lessonIndex) => {
                    const lessonUnlocked = isLessonUnlocked(sectionIndex, lessonIndex);
                    const completed = isLessonCompleted(lesson.id);

                    return (
                      <div
                        key={lesson.id}
                        className={`
                          flex items-center justify-between p-4 rounded-lg border-2 transition-all cursor-pointer
                          ${!lessonUnlocked 
                            ? 'border-gray-200 bg-gray-50 opacity-60' 
                            : completed
                            ? 'border-green-200 bg-green-50 hover:border-green-300'
                            : 'border-blue-200 bg-blue-50 hover:border-blue-300'
                          }
                        `}
                        onClick={() => lessonUnlocked && navigate(`/lesson/${lesson.id}`)}
                      >
                        <div className="flex items-center space-x-4">
                          <div className={`
                            w-12 h-12 rounded-full flex items-center justify-center
                            ${completed 
                              ? 'bg-green-500 text-white' 
                              : lessonUnlocked
                              ? 'bg-blue-500 text-white'
                              : 'bg-gray-300 text-gray-500'
                            }
                          `}>
                            {completed ? (
                              <CheckCircle className="w-6 h-6" />
                            ) : lessonUnlocked ? (
                              <Play className="w-6 h-6" />
                            ) : (
                              <Lock className="w-6 h-6" />
                            )}
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{lesson.title}</h3>
                            <p className="text-sm text-gray-600">{lesson.description}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>5 min</span>
                          </div>
                          <span className="font-medium text-yellow-600">+{lesson.xp_reward} XP</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {sectionUnlocked && (
                  <div className="mt-6 p-4 bg-purple-50 rounded-lg border-2 border-purple-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-purple-900">Section Project</h4>
                        <p className="text-sm text-purple-700">{section.project.title}</p>
                      </div>
                      <div className="text-sm font-medium text-purple-600">+{section.project.xp_reward} XP</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};