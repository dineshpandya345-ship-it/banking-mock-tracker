
export const getISODate = (date: Date = new Date()): string => {
  return date.toISOString().split('T')[0];
};

export const generateLast365Days = (): string[] => {
  const dates: string[] = [];
  const today = new Date();
  for (let i = 364; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    dates.push(getISODate(d));
  }
  return dates;
};

export const getDateRange = (startStr: string, endStr: string): string[] => {
  const dates: string[] = [];
  let current = new Date(startStr);
  const end = new Date(endStr);
  
  while (current <= end) {
    dates.push(getISODate(new Date(current)));
    current.setDate(current.getDate() + 1);
  }
  return dates;
};

export const formatDurationBrief = (totalSeconds: number): string => {
  const h = (totalSeconds / 3600).toFixed(1);
  return `${h} hrs`;
};
