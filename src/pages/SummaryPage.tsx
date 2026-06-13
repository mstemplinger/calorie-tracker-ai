import type { DailyLog, UserSettings } from '../types';
import { MacroBar } from '../components/summary/MacroBar';
import { MacroPie } from '../components/summary/MacroPie';

interface Props {
  log: DailyLog;
  settings: UserSettings;
}

function sum(entries: DailyLog['entries'], key: keyof typeof entries[0]) {
  return entries.reduce((s, e) => s + (e[key] as number), 0);
}

export function SummaryPage({ log, settings }: Props) {
  const calories = sum(log.entries, 'calories');
  const protein = sum(log.entries, 'protein_g');
  const carbs = sum(log.entries, 'carbs_g');
  const fat = sum(log.entries, 'fat_g');

  const proteinGoal = (settings.calorieGoal * settings.proteinPct) / 100 / 4;
  const carbsGoal = (settings.calorieGoal * settings.carbsPct) / 100 / 4;
  const fatGoal = (settings.calorieGoal * settings.fatPct) / 100 / 9;

  const remaining = settings.calorieGoal - calories;

  return (
    <div className="flex flex-col gap-4">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
        <div className="flex items-center justify-between mb-1">
          <span className="font-semibold text-gray-900">Calories</span>
          <span className={`text-sm font-medium ${remaining < 0 ? 'text-red-500' : 'text-emerald-600'}`}>
            {remaining < 0 ? `${Math.abs(remaining)} over` : `${remaining} left`}
          </span>
        </div>
        <MacroBar label="" value={calories} goal={settings.calorieGoal} unit=" kcal" color="#10b981" />
        <div className="mt-3 text-center text-3xl font-bold text-gray-900">
          {Math.round(calories)}
          <span className="text-base font-normal text-gray-400 ml-1">/ {settings.calorieGoal} kcal</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col items-center gap-4">
        <p className="text-sm font-semibold text-gray-700 self-start">Macro breakdown</p>
        <MacroPie protein={protein} carbs={carbs} fat={fat} />
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col gap-3">
        <p className="text-sm font-semibold text-gray-700">Macro goals</p>
        <MacroBar label="Protein" value={protein} goal={proteinGoal} unit="g" color="#10b981" />
        <MacroBar label="Carbs" value={carbs} goal={carbsGoal} unit="g" color="#f59e0b" />
        <MacroBar label="Fat" value={fat} goal={fatGoal} unit="g" color="#f87171" />
      </div>
    </div>
  );
}
