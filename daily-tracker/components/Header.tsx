import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-black border-b border-zinc-900 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-xl shadow-zinc-900">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <div>
            <h1 className="text-base font-black text-white leading-none uppercase tracking-tight">DAILY TRACKER</h1>
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-tighter">Pro Dashboard</span>
          </div>
        </div>
        <div className="flex gap-4">
          <span className="text-[10px] border border-zinc-800 text-zinc-400 px-3 py-1 rounded-md font-bold uppercase tracking-widest">
            Logged In
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;