export interface FoodEntry {
  id: string;
  timestamp: number;
  description: string;
  name: string;
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  confidence: 'high' | 'medium' | 'low';
}

export interface DailyLog {
  date: string; // "YYYY-MM-DD"
  entries: FoodEntry[];
}

export interface UserSettings {
  calorieGoal: number;
  proteinPct: number;
  carbsPct: number;
  fatPct: number;
}
