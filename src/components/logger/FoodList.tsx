import type { FoodEntry } from '../../types';

interface Props {
  entries: FoodEntry[];
  onRemove: (id: string) => void;
}

const CONFIDENCE_COLOR: Record<FoodEntry['confidence'], string> = {
  high: 'bg-emerald-100 text-emerald-700',
  medium: 'bg-yellow-100 text-yellow-700',
  low: 'bg-red-100 text-red-600',
};

export function FoodList({ entries, onRemove }: Props) {
  if (entries.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <div className="text-4xl mb-2">🍽️</div>
        <p className="text-sm">No entries yet — add your first meal above</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {entries.map(e => (
        <div key={e.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-3 flex items-start gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-semibold text-gray-900 text-sm">{e.name}</span>
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${CONFIDENCE_COLOR[e.confidence]}`}>
                {e.confidence}
              </span>
            </div>
            <p className="text-xs text-gray-400 truncate mt-0.5">{e.description}</p>
            <div className="flex gap-3 mt-1.5 text-xs text-gray-500">
              <span className="font-bold text-gray-800">{e.calories} kcal</span>
              <span>P {e.protein_g}g</span>
              <span>C {e.carbs_g}g</span>
              <span>F {e.fat_g}g</span>
            </div>
          </div>
          <button
            onClick={() => onRemove(e.id)}
            className="text-gray-300 hover:text-red-400 text-lg leading-none shrink-0 transition-colors"
            aria-label="Remove entry"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
