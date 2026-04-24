import React from 'react';

const Navigation = ({ activeTab, setActiveTab, user, onLogout }) => {
  const navItems = [
    { id: 'feedback', label: 'Feedback', icon: '💭', stat: 'Share thoughts' },
    { id: 'evaluate', label: 'Evaluate', icon: '📊', stat: 'Rate courses' },
    { id: 'history', label: 'History', icon: '⏱️', stat: 'Past entries' }
  ];

  return (
    <div className="sticky top-4 z-20 px-4">
      <nav className="max-w-5xl mx-auto bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl">
        <div className="px-4 sm:px-6 py-3">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            {/* Logo Section */}
            <div className="flex items-center gap-3 w-full sm:w-auto justify-between">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2-10h2a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2h2" />
                    </svg>
                  </div>
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-ping"></div>
                </div>
                <div>
                  <h1 className="text-lg font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                    VoiceHub
                  </h1>
                  <p className="text-[10px] text-gray-400">Student Portal</p>
                </div>
              </div>
              
              {/* Mobile user indicator */}
              <div className="sm:hidden flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center">
                  <span className="text-white text-sm font-bold">U</span>
                </div>
              </div>
            </div>

            {/* Navigation Tiles - Bento Grid Style */}
            <div className="flex gap-3 w-full sm:w-auto">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex-1 sm:flex-initial group relative px-4 py-2 rounded-xl transition-all duration-300 ${
                    activeTab === item.id
                      ? 'bg-gradient-to-br from-indigo-500/20 to-purple-600/20 border border-indigo-500/50 shadow-lg'
                      : 'hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`text-2xl transform transition-transform duration-300 ${
                      activeTab === item.id ? 'scale-110' : 'group-hover:scale-110'
                    }`}>
                      {item.icon}
                    </div>
                    <div className="text-left">
                      <p className={`text-sm font-semibold ${
                        activeTab === item.id ? 'text-white' : 'text-gray-300'
                      }`}>
                        {item.label}
                      </p>
                      <p className="text-[10px] text-gray-500 hidden sm:block">
                        {item.stat}
                      </p>
                    </div>
                  </div>
                  
                  {/* Active indicator dot */}
                  {activeTab === item.id && (
                    <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
                  )}
                </button>
              ))}
            </div>

            {/* Desktop User Section */}
            <div className="hidden sm:flex items-center gap-4">
              <div className="flex items-center gap-3 px-3 py-1.5 bg-white/5 rounded-full">
                <div className="text-right">
                  <p className="text-xs text-gray-400">Welcome</p>
                  <p className="text-sm font-semibold text-white">{user?.email?.split('@')[0]}</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center">
                  <span className="text-white text-sm font-bold">
                    {user?.email?.charAt(0).toUpperCase()}
                  </span>
                </div>
              </div>
              
              <button
                onClick={onLogout}
                className="px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-sm transition-all duration-300"
              >
                Exit
              </button>
            </div>
          </div>
        </div>
        
        {/* Bottom animated border */}
        <div className="h-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full transform origin-left animate-gradient" style={{ backgroundSize: '200% 200%' }}></div>
      </nav>
    </div>
  );
};

export default Navigation;