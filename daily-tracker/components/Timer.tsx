
import React, { useState, useEffect, useRef } from 'react';

interface TimerProps {
  onSave: (seconds: number) => void;
}

const Timer: React.FC<TimerProps> = ({ onSave }) => {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (isActive) {
      timerRef.current = window.setInterval(() => {
        setSeconds(s => s + 1);
      }, 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive]);

  const handleStart = () => setIsActive(true);
  const handlePause = () => setIsActive(false);
  const handleReset = () => {
    setIsActive(false);
    setSeconds(0);
  };

  const handleSave = () => {
    onSave(seconds);
    handleReset();
  };

  const formatTime = (totalSecs: number) => {
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center text-center">
      <div className="text-8xl font-black text-white tracking-tighter tabular-nums mb-2">
        {formatTime(seconds)}
      </div>
      <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.3em] mb-8">
        Live Focus Session
      </p>
      
      <div className="flex items-center gap-3">
        {!isActive ? (
          <button
            onClick={handleStart}
            className="px-10 py-4 bg-white text-black rounded-xl font-black hover:bg-zinc-200 transition-all shadow-xl flex items-center gap-2"
          >
            Start Session
          </button>
        ) : (
          <button
            onClick={handlePause}
            className="px-10 py-4 bg-zinc-800 text-white rounded-xl font-black hover:bg-zinc-700 transition-all flex items-center gap-2"
          >
            Pause
          </button>
        )}
        <button
          onClick={handleReset}
          className="px-6 py-4 text-zinc-500 hover:text-white font-bold transition-colors"
        >
          Reset
        </button>
        
        {seconds > 0 && (
          <button
            onClick={handleSave}
            className="px-6 py-4 bg-zinc-900 border border-zinc-800 text-white rounded-xl font-bold hover:bg-zinc-800 transition-all"
          >
            Save
          </button>
        )}
      </div>
    </div>
  );
};

export default Timer;
