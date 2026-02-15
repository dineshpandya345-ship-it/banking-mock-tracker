
import React, { useState, useEffect } from 'react';

interface ScoreTypeStats {
  last: number;
  best: number;
}

interface MockScoreSectionProps {
  preStats: ScoreTypeStats;
  mainsStats: ScoreTypeStats;
  currentPre?: number;
  currentMains?: number;
  onSaveScore: (score: number, type: 'pre' | 'mains') => void;
}

const MockScoreSection: React.FC<MockScoreSectionProps> = ({ 
  preStats, 
  mainsStats, 
  currentPre,
  currentMains,
  onSaveScore 
}) => {
  const [preInput, setPreInput] = useState('');
  const [mainsInput, setMainsInput] = useState('');

  // Sync inputs if scores already exist for the day
  useEffect(() => {
    setPreInput(currentPre !== undefined ? currentPre.toString() : '');
    setMainsInput(currentMains !== undefined ? currentMains.toString() : '');
  }, [currentPre, currentMains]);

  const handleSave = (type: 'pre' | 'mains') => {
    const val = type === 'pre' ? preInput : mainsInput;
    const score = parseFloat(val);
    if (!isNaN(score) && score >= 0 && score <= 100) {
      onSaveScore(score, type);
    } else if (val === '') {
      // Allow clearing
      onSaveScore(0, type);
    } else {
      alert("Enter a valid score (0-100)");
    }
  };

  return (
    <div className="border-t border-zinc-900 pt-10 mt-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Pre Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-xs font-black text-zinc-400 uppercase tracking-widest">Mock Prelims</h3>
              <p className="text-[10px] text-zinc-600 font-bold uppercase">Target: 70+</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-zinc-500 font-bold bg-zinc-900 px-2 py-1 rounded">Best: {preStats.best}%</span>
            </div>
          </div>
          <div className="flex gap-2 bg-zinc-950 p-1 rounded-2xl border border-zinc-900 focus-within:border-green-900 transition-colors">
            <input
              type="number"
              value={preInput}
              onChange={(e) => setPreInput(e.target.value)}
              placeholder="0-100"
              className="flex-1 px-5 py-3 bg-transparent focus:outline-none text-white font-bold text-lg"
            />
            <button
              onClick={() => handleSave('pre')}
              className="px-6 py-3 bg-green-600 text-white rounded-xl font-black hover:bg-green-500 transition-all text-sm shadow-lg shadow-green-900/20"
            >
              Update
            </button>
          </div>
          <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
            <div 
              className="h-full bg-green-500 transition-all duration-700 shadow-[0_0_10px_rgba(34,197,94,0.4)]"
              style={{ width: `${currentPre || 0}%` }}
            />
          </div>
        </div>

        {/* Mains Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-xs font-black text-zinc-400 uppercase tracking-widest">Mock Mains</h3>
              <p className="text-[10px] text-zinc-600 font-bold uppercase">Target: 50+</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-zinc-500 font-bold bg-zinc-900 px-2 py-1 rounded">Best: {mainsStats.best}%</span>
            </div>
          </div>
          <div className="flex gap-2 bg-zinc-950 p-1 rounded-2xl border border-zinc-900 focus-within:border-blue-900 transition-colors">
            <input
              type="number"
              value={mainsInput}
              onChange={(e) => setMainsInput(e.target.value)}
              placeholder="0-100"
              className="flex-1 px-5 py-3 bg-transparent focus:outline-none text-white font-bold text-lg"
            />
            <button
              onClick={() => handleSave('mains')}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl font-black hover:bg-blue-500 transition-all text-sm shadow-lg shadow-blue-900/20"
            >
              Update
            </button>
          </div>
          <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
            <div 
              className="h-full bg-blue-500 transition-all duration-700 shadow-[0_0_10px_rgba(59,130,246,0.4)]"
              style={{ width: `${currentMains || 0}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MockScoreSection;
