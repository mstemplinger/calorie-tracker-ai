import type { FoodEntry, DailyLog } from '../types';
import { FoodInput } from '../components/logger/FoodInput';
import { FoodList } from '../components/logger/FoodList';

interface Props {
  log: DailyLog;
  onAdd: (e: FoodEntry) => void;
  onRemove: (id: string) => void;
}

export function LoggerPage({ log, onAdd, onRemove }: Props) {
  const total = log.entries.reduce((s, e) => s + e.calories, 0);

  return (
    <div className="flex flex-col gap-4">
      <FoodInput onAdd={onAdd} />
      {log.entries.length > 0 && (
        <div className="flex items-center justify-between px-1">
          <span className="text-sm font-medium text-gray-600">Today's entries</span>
          <span className="text-sm font-bold text-emerald-600">{total} kcal total</span>
        </div>
      )}
      <FoodList entries={log.entries} onRemove={onRemove} />
    </div>
  );
}
