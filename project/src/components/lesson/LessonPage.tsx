import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProgress } from '../../contexts/ProgressContext';
import { courses } from '../../data/courses';
import { Question } from '../../types';
import { CheckCircle, XCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { toast } from 'react-hot-toast';

export const LessonPage: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const { progress, completeLesson, loseHeart } = useProgress();
  
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);

  // Find the lesson
  let lesson = null;
  let courseId = '';
  for (const course of courses) {
    for (const section of course.sections) {
      const foundLesson = section.lessons.find(l => l.id === lessonId);
      if (foundLesson) {
        lesson = foundLesson;
        courseId = course.id;
        break;
      }
    }
    if (lesson) break;
  }

  if (!lesson) {
    return <div>Lesson not found</div>;
  }

  const totalSteps = 1 + lesson.questions.length; // Content + Questions
  const isContentStep = currentStep === 0;
  const currentQuestion = isContentStep ? null : lesson.questions[currentStep - 1];

  const handleNext = () => {
    if (isContentStep) {
      setCurrentStep(1);
      return;
    }

    if (!selectedAnswer && currentQuestion) {
      toast.error('Please select an answer');
      return;
    }

    if (currentQuestion && !showResult) {
      const correct = selectedAnswer === currentQuestion.correct_answer;
      setIsCorrect(correct);
      setShowResult(true);
      
      if (!correct && progress && progress.hearts > 0) {
        loseHeart();
        toast.error('Incorrect! You lost a heart');
      }
      
      setUserAnswers([...userAnswers, selectedAnswer]);
      return;
    }

    // Move to next question or complete lesson
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
      setSelectedAnswer('');
      setShowResult(false);
    } else {
      // Complete lesson
      completeLesson(lesson.id, lesson.xp_reward);
      toast.success(`Lesson completed! +${lesson.xp_reward} XP`);
      navigate(`/course/${courseId.split('-')[0]}`);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setSelectedAnswer('');
      setShowResult(false);
    }
  };

  const canProceed = isContentStep || selectedAnswer || showResult;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-600">
            {currentStep + 1} of {totalSteps}
          </span>
          <span className="text-sm font-medium text-gray-600">
            {lesson.title}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 mb-8">
        {isContentStep ? (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">{lesson.content.concept}</h1>
            <div className="prose prose-gray max-w-none">
              <p className="text-lg text-gray-700 leading-relaxed">
                {lesson.content.explanation}
              </p>
            </div>
            
            {lesson.content.examples.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Examples:</h3>
                <div className="space-y-3">
                  {lesson.content.examples.map((example, index) => (
                    <div key={index} className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
                      <p className="text-gray-800 font-mono text-sm">{example}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {lesson.content.tips && lesson.content.tips.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">💡 Tips:</h3>
                <ul className="space-y-2">
                  {lesson.content.tips.map((tip, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="text-blue-500 font-bold">•</span>
                      <span className="text-gray-700">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : currentQuestion ? (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Question {currentStep} of {lesson.questions.length}
            </h2>
            <p className="text-lg text-gray-800">{currentQuestion.question}</p>
            
            <div className="space-y-3">
              {currentQuestion.options?.map((option, index) => (
                <button
                  key={index}
                  onClick={() => !showResult && setSelectedAnswer(option)}
                  disabled={showResult}
                  className={`
                    w-full p-4 text-left rounded-lg border-2 transition-all
                    ${selectedAnswer === option
                      ? showResult
                        ? isCorrect
                          ? 'border-green-500 bg-green-50 text-green-800'
                          : 'border-red-500 bg-red-50 text-red-800'
                        : 'border-blue-500 bg-blue-50'
                      : showResult && option === currentQuestion.correct_answer
                      ? 'border-green-500 bg-green-50 text-green-800'
                      : 'border-gray-300 hover:border-gray-400 bg-white'
                    }
                    ${showResult ? 'cursor-default' : 'cursor-pointer'}
                  `}
                >
                  <div className="flex items-center justify-between">
                    <span>{option}</span>
                    {showResult && (
                      <div>
                        {selectedAnswer === option && (
                          isCorrect ? (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          ) : (
                            <XCircle className="w-5 h-5 text-red-600" />
                          )
                        )}
                        {option === currentQuestion.correct_answer && selectedAnswer !== option && (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        )}
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>

            {showResult && (
              <div className={`p-4 rounded-lg ${isCorrect ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                <p className={`font-medium ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                  {isCorrect ? '✅ Correct!' : '❌ Incorrect'}
                </p>
                <p className="text-gray-700 mt-2">{currentQuestion.explanation}</p>
              </div>
            )}
          </div>
        ) : null}
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <button
          onClick={handlePrevious}
          disabled={currentStep === 0}
          className="flex items-center space-x-2 px-6 py-3 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Previous</span>
        </button>

        <button
          onClick={handleNext}
          disabled={!canProceed}
          className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <span>{currentStep === totalSteps - 1 ? 'Complete' : 'Next'}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};