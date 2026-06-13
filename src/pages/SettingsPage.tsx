import type { UserSettings } from '../types';

interface Props {
  settings: UserSettings;
  onUpdate: (s: Partial<UserSettings>) => void;
}

function NumInput({ label, value, onChange, min, max, unit }: {
  label: string; value: number; onChange: (v: number) => void;
  min: number; max: number; unit: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <label className="text-sm text-gray-700">{label}</label>
      <div className="flex items-center gap-1">
        <input
          type="number"
          min={min}
          max={max}
          value={value}
          onChange={e => onChange(Number(e.target.value))}
          className="w-20 border border-gray-200 rounded-lg px-2 py-1 text-sm text-right focus:outline-none focus:ring-2 focus:ring-emerald-400"
        />
        <span className="text-xs text-gray-500 w-8">{unit}</span>
      </div>
    </div>
  );
}

export function SettingsPage({ settings, onUpdate }: Props) {
  const macroTotal = settings.proteinPct + settings.carbsPct + settings.fatPct;

  return (
    <div className="flex flex-col gap-4">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col gap-4">
        <p className="text-sm font-semibold text-gray-700">Daily goals</p>
        <NumInput
          label="Calorie goal"
          value={settings.calorieGoal}
          onChange={v => onUpdate({ calorieGoal: v })}
          min={500} max={10000} unit="kcal"
        />
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-gray-700">Macro targets</p>
          <span className={`text-xs font-medium ${macroTotal !== 100 ? 'text-red-500' : 'text-emerald-600'}`}>
            Total: {macroTotal}%{macroTotal !== 100 ? ' (must be 100%)' : ''}
          </span>
        </div>
        <NumInput
          label="Protein %"
          value={settings.proteinPct}
          onChange={v => onUpdate({ proteinPct: v })}
          min={0} max={100} unit="%"
        />
        <NumInput
          label="Carbs %"
          value={settings.carbsPct}
          onChange={v => onUpdate({ carbsPct: v })}
          min={0} max={100} unit="%"
        />
        <NumInput
          label="Fat %"
          value={settings.fatPct}
          onChange={v => onUpdate({ fatPct: v })}
          min={0} max={100} unit="%"
        />
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-700">
        <strong>Note:</strong> Your Anthropic API key must be set in <code>.env</code> as{' '}
        <code>VITE_ANTHROPIC_API_KEY</code>. This app calls the API directly from your browser.
      </div>
    </div>
  );
}
