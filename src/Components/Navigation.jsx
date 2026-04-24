import React from 'react';

const Navigation = ({ activeTab, setActiveTab, user, onLogout }) => {
  const navItems = [
    { id: 'feedback', label: 'Feedback', icon: '💭', stat: 'Share thoughts' },
    { id: 'evaluate', label: 'Evaluate', icon: '📊', stat: 'Rate courses' },
    { id: 'history', label: 'History', icon: '⏱️', stat: 'Past entries' }
  ];

  return (
    <div className="sticky top-6 z-50 px-4">
      {/* Increased blur and added a subtle ring for depth */}
      <nav className="max-w-5xl mx-auto bg-slate-900/40 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.4)] ring-1 ring-white/5 overflow-hidden">
        <div className="px-5 sm:px-8 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
            
            {/* Logo Section - Enhanced Gradient & Glow */}
            <div className="flex items-center gap-4 w-full sm:w-auto justify-between">
              <div className="flex items-center gap-3">
                <div className="relative group cursor-pointer">
                  <div className="w-11 h-11 bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20 transition-transform duration-500 group-hover:rotate-12">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12h6m-6 4h6m2-10h2a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2h2" />
                    </svg>
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-[3px] border-[#0f172a] animate-pulse"></div>
                </div>
                <div>
                  <h1 className="text-xl font-black tracking-tight bg-gradient-to-br from-white to-gray-400 bg-clip-text text-transparent">
                    VoiceHub
                  </h1>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-400/80">Student Portal</p>
                </div>
              </div>
              
              {/* Mobile Profile Circle */}
              <div className="sm:hidden w-9 h-9 rounded-full border border-white/20 bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                <span className="text-white text-xs font-bold">U</span>
              </div>
            </div>

            {/* Navigation - Modern Segmented Control Style */}
            <div className="flex gap-2 p-1 bg-white/5 rounded-2xl border border-white/5 w-full sm:w-auto">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex-1 sm:flex-initial relative px-5 py-2.5 rounded-xl transition-all duration-500 ease-out group ${
                    activeTab === item.id
                      ? 'bg-white/10 shadow-[0_0_20px_rgba(99,102,241,0.2)] border border-white/10'
                      : 'hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3 relative z-10">
                    <div className={`text-xl transition-transform duration-500 ${
                      activeTab === item.id ? 'scale-125 rotate-6' : 'group-hover:scale-110'
                    }`}>
                      {item.icon}
                    </div>
                    <div className="text-left">
                      <p className={`text-sm font-bold transition-colors duration-300 ${
                        activeTab === item.id ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'
                      }`}>
                        {item.label}
                      </p>
                      <p className="text-[9px] font-medium text-gray-500 hidden md:block">
                        {item.stat}
                      </p>
                    </div>
                  </div>
                  
                  {/* Subtle highlight bar for active state */}
                  {activeTab === item.id && (
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-indigo-400 rounded-full blur-[1px]"></div>
                  )}
                </button>
              ))}
            </div>

            {/* Desktop User Section - Clean & Minimal */}
            <div className="hidden sm:flex items-center gap-5">
              <div className="flex items-center gap-3 pl-4 border-l border-white/10">
                <div className="text-right">
                  <p className="text-[10px] font-bold text-gray-500 uppercase">Logged in</p>
                  <p className="text-sm font-bold text-white tracking-wide">{user?.email?.split('@')[0]}</p>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center group-hover:border-indigo-500/50 transition-colors">
                  <span className="text-indigo-400 font-black">
                    {user?.email?.charAt(0).toUpperCase()}
                  </span>
                </div>
              </div>
              
              <button
                onClick={onLogout}
                className="px-4 py-2 rounded-xl bg-red-500/5 hover:bg-red-500/20 border border-red-500/10 text-red-400 text-xs font-black uppercase tracking-widest transition-all duration-300 active:scale-95"
              >
                Exit
              </button>
            </div>
          </div>
        </div>
        
        {/* Animated Loading Bar effect at the bottom */}
        <div className="h-[2px] w-full bg-white/5 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent w-1/2 animate-shimmer"></div>
        </div>
      </nav>
    </div>
  );
};

export default Navigation;