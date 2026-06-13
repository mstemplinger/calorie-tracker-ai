import { useState, useCallback } from 'react';
import type { FoodEntry, DailyLog } from '../types';
import { getLog, saveLog, todayKey } from '../lib/storage';

export function useDailyLog() {
  const [log, setLog] = useState<DailyLog>(() => getLog(todayKey()));

  const addEntry = useCallback((entry: FoodEntry) => {
    setLog(prev => {
      const updated = { ...prev, entries: [...prev.entries, entry] };
      saveLog(updated);
      return updated;
    });
  }, []);

  const removeEntry = useCallback((id: string) => {
    setLog(prev => {
      const updated = { ...prev, entries: prev.entries.filter(e => e.id !== id) };
      saveLog(updated);
      return updated;
    });
  }, []);

  return { log, addEntry, removeEntry };
}
