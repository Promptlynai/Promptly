import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ProgressProvider } from './contexts/ProgressContext';
import { Header } from './components/layout/Header';
import { EnhancedDashboard } from './components/dashboard/EnhancedDashboard';
import { CoursePage } from './components/course/CoursePage';
import { LessonPage } from './components/lesson/LessonPage';
import { ModelPlayground } from './components/playground/ModelPlayground';
import { CommunityHub } from './components/community/CommunityHub';
import { AnalyticsDashboard } from './components/analytics/AnalyticsDashboard';
import { AuthPage } from './pages/AuthPage';

const AppContent: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-3xl w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center animate-pulse">
            P
          </div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthPage />;
  }

  return (
    <ProgressProvider>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<EnhancedDashboard />} />
            <Route path="/course/:tier" element={<CoursePage />} />
            <Route path="/lesson/:lessonId" element={<LessonPage />} />
            <Route path="/playground" element={<ModelPlayground />} />
            <Route path="/community" element={<CommunityHub />} />
            <Route path="/analytics" element={<AnalyticsDashboard />} />
          </Routes>
        </main>
      </div>
    </ProgressProvider>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#363636',
              color: '#fff',
            },
          }}
        />
      </AuthProvider>
    </Router>
  );
}

export default App;