
import React from 'react';
import { StudyRecord } from '../types';
import { formatDurationBrief } from '../utils/dateUtils';
import { COLOR_LEVELS } from '../constants';

interface StudyGridProps {
  records: Record<string, StudyRecord>;
  onDayClick: (date: string) => void;
  displayDates: string[];
}

const StudyGrid: React.FC<StudyGridProps> = ({ records, onDayClick, displayDates }) => {
  const getLevel = (seconds: number): string => {
    const hours = seconds / 3600;
    if (hours === 0) return COLOR_LEVELS.LEVEL_0;
    if (hours < 3) return COLOR_LEVELS.LEVEL_1;
    if (hours < 5) return COLOR_LEVELS.LEVEL_2;
    return COLOR_LEVELS.LEVEL_3;
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-7 sm:grid-cols-10 md:grid-cols-12 lg:grid-cols-14 gap-2 md:gap-3">
        {displayDates.map((date) => {
          const record = records[date];
          const seconds = record?.totalSeconds || 0;
          const levelClass = getLevel(seconds);
          const dayNumber = date.split('-')[2];
          
          return (
            <div
              key={date}
              onClick={() => onDayClick(date)}
              className={`aspect-square rounded-[6px] cursor-pointer transition-all duration-300 relative group ${levelClass} border border-zinc-800/40 hover:scale-105 hover:z-10 flex items-center justify-center`}
            >
              <span className="text-[8px] font-bold text-white/20 group-hover:text-white/80 pointer-events-none transition-colors">
                {parseInt(dayNumber, 10)}
              </span>
              
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 hidden group-hover:block z-50 w-56 bg-white text-black text-[10px] px-3 py-3 rounded-xl shadow-2xl pointer-events-none">
                <div className="font-black border-b border-zinc-100 pb-2 mb-2 flex justify-between">
                  <span>{date}</span>
                  <span className="text-zinc-400 uppercase tracking-tighter">Daily Stats</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between gap-4">
                    <span className="text-zinc-400 font-bold uppercase tracking-tight">Time:</span>
                    <span className="font-black text-xs">{formatDurationBrief(seconds)}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    {record?.preScore !== undefined && record.preScore > 0 && (
                      <div className="bg-green-50 p-1.5 rounded-lg border border-green-100 flex flex-col items-center">
                        <span className="text-green-800 font-black text-[8px] uppercase">Pre</span>
                        <span className="font-black text-green-600">{record.preScore}</span>
                      </div>
                    )}
                    {record?.mainsScore !== undefined && record.mainsScore > 0 && (
                      <div className="bg-blue-50 p-1.5 rounded-lg border border-blue-100 flex flex-col items-center">
                        <span className="text-blue-800 font-black text-[8px] uppercase">Mains</span>
                        <span className="font-black text-blue-600">{record.mainsScore}</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rotate-45"></div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-8 flex items-center justify-end gap-3 text-[10px] font-black text-zinc-600 uppercase tracking-widest">
        <span>Rest Day</span>
        <div className={`w-3 h-3 rounded-[2px] ${COLOR_LEVELS.LEVEL_0} border border-zinc-800`}></div>
        <div className={`w-3 h-3 rounded-[2px] ${COLOR_LEVELS.LEVEL_1}`}></div>
        <div className={`w-3 h-3 rounded-[2px] ${COLOR_LEVELS.LEVEL_2}`}></div>
        <div className={`w-3 h-3 rounded-[2px] ${COLOR_LEVELS.LEVEL_3}`}></div>
        <span>Peak Focus</span>
      </div>
    </div>
  );
};

export default StudyGrid;
