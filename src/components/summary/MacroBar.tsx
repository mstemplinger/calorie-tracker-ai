interface Props {
  label: string;
  value: number;
  goal: number;
  unit: string;
  color: string;
}

export function MacroBar({ label, value, goal, unit, color }: Props) {
  const pct = Math.min(100, goal > 0 ? (value / goal) * 100 : 0);

  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="font-medium text-gray-700">{label}</span>
        <span className="text-gray-500">
          <span className="font-semibold text-gray-900">{Math.round(value)}</span>
          {' / '}{Math.round(goal)}{unit}
        </span>
      </div>
      <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}
