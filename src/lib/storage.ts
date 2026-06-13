import type { DailyLog, UserSettings } from '../types';

const LOG_PREFIX = 'calo_log_';
const SETTINGS_KEY = 'calo_settings';

export function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function getLog(date: string): DailyLog {
  const raw = localStorage.getItem(LOG_PREFIX + date);
  if (raw) return JSON.parse(raw) as DailyLog;
  return { date, entries: [] };
}

export function saveLog(log: DailyLog): void {
  localStorage.setItem(LOG_PREFIX + log.date, JSON.stringify(log));
}

export function getLast7Days(): DailyLog[] {
  const logs: DailyLog[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    logs.push(getLog(key));
  }
  return logs;
}

export const DEFAULT_SETTINGS: UserSettings = {
  calorieGoal: 2000,
  proteinPct: 30,
  carbsPct: 40,
  fatPct: 30,
};

export function getSettings(): UserSettings {
  const raw = localStorage.getItem(SETTINGS_KEY);
  if (raw) return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  return DEFAULT_SETTINGS;
}

export function saveSettings(s: UserSettings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
}
