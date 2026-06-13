interface Props {
  date: string;
  calories: number;
  goal: number;
}

export function DayBar({ date, calories, goal }: Props) {
  const pct = Math.min(100, goal > 0 ? (calories / goal) * 100 : 0);
  const label = new Date(date + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'numeric', day: 'numeric' });
  const over = calories > goal;

  return (
    <div className="flex items-end gap-2">
      <span className="text-xs text-gray-500 w-16 shrink-0 text-right">{label}</span>
      <div className="flex-1 bg-gray-100 rounded-full h-5 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${over ? 'bg-red-400' : 'bg-emerald-500'}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-xs text-gray-700 w-16 shrink-0">{calories} kcal</span>
    </div>
  );
}
