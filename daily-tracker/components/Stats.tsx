
import React, { useMemo } from 'react';
import { StudyRecord } from '../types';
import { getISODate, formatDurationBrief } from '../utils/dateUtils';

interface StatsProps {
  records: Record<string, StudyRecord>;
}

const Stats: React.FC<StatsProps> = ({ records }) => {
  const stats = useMemo(() => {
    const today = new Date();
    let currentStreak = 0;
    let totalSeconds = 0;
    
    Object.values(records).forEach(r => totalSeconds += r.totalSeconds);

    let tempDate = new Date(today);
    // If today is empty, check if we had a streak up until yesterday
    if (!records[getISODate(tempDate)] || records[getISODate(tempDate)].totalSeconds === 0) {
      tempDate.setDate(tempDate.getDate() - 1);
    }
    
    while (true) {
      const dateStr = getISODate(tempDate);
      if (records[dateStr] && records[dateStr].totalSeconds > 0) {
        currentStreak++;
        tempDate.setDate(tempDate.getDate() - 1);
      } else {
        break;
      }
    }

    return { totalSeconds, currentStreak };
  }, [records]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <StatCard label="Total Effort" value={formatDurationBrief(stats.totalSeconds)} color="text-white" />
      <StatCard label="Active Streak" value={`${stats.currentStreak} Days`} color="text-green-400" />
    </div>
  );
};

const StatCard: React.FC<{ label: string; value: string; color: string }> = ({ label, value, color }) => (
  <div className="bg-zinc-950 border border-zinc-900 p-8 rounded-3xl shadow-2xl flex flex-col justify-center items-center text-center">
    <div className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em] mb-2">{label}</div>
    <div className={`text-4xl font-black ${color}`}>{value}</div>
  </div>
);

export default Stats;
