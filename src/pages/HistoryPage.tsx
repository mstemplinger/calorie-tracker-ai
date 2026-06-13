import { useEffect, useState } from 'react';
import type { DailyLog, UserSettings } from '../types';
import { getLast7Days } from '../lib/storage';
import { DayBar } from '../components/history/DayBar';

interface Props {
  settings: UserSettings;
}

export function HistoryPage({ settings }: Props) {
  const [logs, setLogs] = useState<DailyLog[]>([]);

  useEffect(() => {
    setLogs(getLast7Days());
  }, []);

  const totalCaloriesAll = logs.reduce(
    (s, l) => s + l.entries.reduce((ss, e) => ss + e.calories, 0), 0,
  );
  const avg = logs.length > 0 ? Math.round(totalCaloriesAll / logs.length) : 0;

  return (
    <div className="flex flex-col gap-4">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
        <p className="text-sm font-semibold text-gray-700 mb-1">7-day average</p>
        <p className="text-3xl font-bold text-gray-900">{avg} <span className="text-base font-normal text-gray-400">kcal/day</span></p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col gap-3">
        <p className="text-sm font-semibold text-gray-700">Daily calories</p>
        {logs.map(l => (
          <DayBar
            key={l.date}
            date={l.date}
            calories={Math.round(l.entries.reduce((s, e) => s + e.calories, 0))}
            goal={settings.calorieGoal}
          />
        ))}
      </div>
    </div>
  );
}
