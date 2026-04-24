import React, { useState, useEffect } from 'react';
import LoginForm from './Components/LoginForm';
import Dashboard from './Components/Dashboard';
import './App.css';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('eduecho_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = (email) => {
    const userData = { email, name: email.split('@')[0] };
    setUser(userData);
    localStorage.setItem('eduecho_user', JSON.stringify(userData));
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    localStorage.removeItem('eduecho_user');
  };

  // Create particles
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: Math.random() * 5 + 2,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 10
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 animate-gradient relative overflow-hidden">
      {/* Animated Particles Background */}
      <div className="particle-bg">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="particle absolute rounded-full bg-white opacity-20"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animation: `floatSlow ${particle.duration}s ease-in-out infinite`,
              animationDelay: `${particle.delay}s`
            }}
          />
        ))}
      </div>

      {/* Animated Gradient Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-floatSlow"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-floatSlow" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-floatSlow" style={{ animationDelay: '4s' }}></div>
      </div>
      
      {/* Main Content */}
      <div className="relative z-10">
        {!isLoggedIn ? (
          <div className="animate-fadeIn">
            <LoginForm onLogin={handleLogin} />
          </div>
        ) : (
          <div className="animate-fadeIn">
            <Dashboard user={user} onLogout={handleLogout} />
          </div>
        )}
      </div>
    </div>
  );
};

export default App;