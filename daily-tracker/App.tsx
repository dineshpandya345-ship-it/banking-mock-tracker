
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { StudyRecord } from './types';
import { STORAGE_KEY } from './constants';
import { getISODate, getDateRange, generateLast365Days } from './utils/dateUtils';
import Header from './components/Header';
import StudyGrid from './components/StudyGrid';
import Stats from './components/Stats';
import MockScoreSection from './components/MockScoreSection';

const App: React.FC = () => {
  const [records, setRecords] = useState<Record<string, StudyRecord>>({});
  
  // Date being logged
  const [logDate, setLogDate] = useState(getISODate());

  // View Range
  const [startDate, setStartDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - 15);
    return getISODate(d);
  });
  const [endDate, setEndDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 15);
    return getISODate(d);
  });

  // Today's local inputs (synced with records[logDate])
  const [inputHours, setInputHours] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setRecords(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse records", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  }, [records]);

  // When logDate changes or records update, sync the main input fields
  useEffect(() => {
    const record = records[logDate];
    if (record) {
      setInputHours(record.totalSeconds ? (record.totalSeconds / 3600).toString() : '');
    } else {
      setInputHours('');
    }
  }, [logDate, records]);

  const displayDates = useMemo(() => {
    try {
      const range = getDateRange(startDate, endDate);
      return range.length > 0 ? range : generateLast365Days();
    } catch {
      return generateLast365Days();
    }
  }, [startDate, endDate]);

  const saveScore = useCallback((score: number, type: 'pre' | 'mains') => {
    setRecords(prev => {
      const existing = prev[logDate];
      const field = type === 'pre' ? 'preScore' : 'mainsScore';
      return {
        ...prev,
        [logDate]: {
          ...existing,
          date: logDate,
          totalSeconds: existing?.totalSeconds || 0,
          [field]: score
        }
      };
    });
  }, [logDate]);

  const handleUpdateDaily = () => {
    const hours = parseFloat(inputHours);
    if (isNaN(hours) && inputHours !== '') {
       alert("Please enter a valid number of hours.");
       return;
    }
    
    setRecords(prev => ({
      ...prev,
      [logDate]: {
        ...prev[logDate],
        date: logDate,
        totalSeconds: isNaN(hours) ? 0 : Math.round(hours * 3600)
      }
    }));
  };

  const scoreStats = useMemo(() => {
    const all = Object.values(records);
    const preScores = all.filter(r => r.preScore !== undefined && r.preScore > 0).map(r => r.preScore as number);
    const mainsScores = all.filter(r => r.mainsScore !== undefined && r.mainsScore > 0).map(r => r.mainsScore as number);

    return {
      pre: {
        last: preScores.length > 0 ? preScores[preScores.length - 1] : 0,
        best: preScores.length > 0 ? Math.max(...preScores) : 0,
      },
      mains: {
        last: mainsScores.length > 0 ? mainsScores[mainsScores.length - 1] : 0,
        best: mainsScores.length > 0 ? Math.max(...mainsScores) : 0,
      }
    };
  }, [records]);

  return (
    <div className="min-h-screen bg-black text-white pb-32">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 mt-16 space-y-10">
        
        {/* Statistics Overview */}
        <Stats records={records} />

        {/* Daily Log Section */}
        <section className="bg-zinc-950 rounded-[32px] border border-zinc-900 p-10 md:p-16 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/5 blur-[100px] pointer-events-none -mr-32 -mt-32"></div>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl font-black mb-1">Daily Log</h2>
              <p className="text-zinc-500 text-xs font-bold uppercase tracking-[0.2em]">Record details for your preparation</p>
            </div>
            <div className="flex flex-col gap-2 min-w-[200px]">
              <label className="text-[10px] font-black text-zinc-600 uppercase tracking-widest px-1">Selected Date</label>
              <input 
                type="date" 
                value={logDate}
                onChange={(e) => setLogDate(e.target.value)}
                className="bg-zinc-900 border border-zinc-800 p-3 rounded-xl text-white font-bold focus:outline-none focus:ring-2 focus:ring-white/10 transition-all cursor-pointer text-sm"
              />
            </div>
          </div>
          
          <div className="max-w-md mx-auto mb-8 space-y-4">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block text-center">Study Hours</label>
              <input 
                type="number" 
                value={inputHours}
                onChange={(e) => setInputHours(e.target.value)}
                placeholder="Consistency"
                className="w-full bg-zinc-900 border border-zinc-800 p-8 rounded-3xl text-4xl font-black text-white text-center focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all placeholder:text-zinc-800"
              />
          </div>

          <button 
            onClick={handleUpdateDaily}
            className="w-full py-5 bg-white text-black font-black rounded-3xl hover:bg-zinc-200 transition-all active:scale-[0.98] shadow-xl text-lg mb-10"
          >
            Save Daily Hours
          </button>

          <MockScoreSection 
            preStats={scoreStats.pre}
            mainsStats={scoreStats.mains}
            currentPre={records[logDate]?.preScore}
            currentMains={records[logDate]?.mainsScore}
            onSaveScore={saveScore} 
          />
        </section>

        {/* Heatmap Section */}
        <section className="bg-zinc-950 rounded-[32px] border border-zinc-900 p-10 shadow-2xl">
          <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-black mb-1">Performance Grid</h2>
              <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Heatmap of your consistent efforts</p>
            </div>
            <div className="flex gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-[8px] font-black text-zinc-600 uppercase">View Start</span>
                <input 
                  type="date" 
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="bg-zinc-900 border border-zinc-800 p-2 rounded-lg text-[10px] font-bold text-white focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[8px] font-black text-zinc-600 uppercase">View End</span>
                <input 
                  type="date" 
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="bg-zinc-900 border border-zinc-800 p-2 rounded-lg text-[10px] font-bold text-white focus:outline-none"
                />
              </div>
            </div>
          </div>
          
          <StudyGrid 
            records={records} 
            displayDates={displayDates}
            onDayClick={(date) => setLogDate(date)}
          />
        </section>
      </main>
    </div>
  );
};

export default App;
