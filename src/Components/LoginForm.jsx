// components/LoginForm.jsx
import React, { useState } from 'react';

const LoginForm = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }
    onLogin(email);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-5">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden border border-white/40 animate-fadeIn">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-700 px-6 py-8 text-center">
          <div className="inline-flex items-center justify-center bg-white/20 rounded-full p-3 mb-3">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-white tracking-tight">EduEcho</h2>
          <p className="text-indigo-100 text-sm mt-1">Student Feedback & Course Evaluation</p>
        </div>
        <div className="p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm">
                {error}
              </div>
            )}
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-1">
                Student Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none transition"
                placeholder="student@university.edu"
              />
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none transition"
                placeholder="••••••••"
              />
            </div>
            <div className="text-xs text-gray-500 text-center -mt-2">
              Demo: any email + any password
            </div>
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl shadow-md transition transform active:scale-95"
            >
              Access Dashboard →
            </button>
          </form>
          <div className="mt-5 text-center text-sm text-gray-500 border-t pt-4">
            <span className="italic">Secure evaluation portal</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;