import React, { useState } from 'react';
import { AuthForm } from '../components/auth/AuthForm';

export const AuthPage: React.FC = () => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-8 flex items-center justify-center min-h-screen">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-3xl w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center">
              P
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Promptly</h1>
            <p className="text-gray-600">Master the art of AI communication</p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <AuthForm mode={mode} onToggle={() => setMode(mode === 'login' ? 'signup' : 'login')} />
          </div>
        </div>
      </div>
    </div>
  );
};