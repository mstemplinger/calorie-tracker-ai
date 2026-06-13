import { useState } from 'react';
import { Header } from './components/layout/Header';
import { NavTabs } from './components/layout/NavTabs';
import { LoggerPage } from './pages/LoggerPage';
import { SummaryPage } from './pages/SummaryPage';
import { HistoryPage } from './pages/HistoryPage';
import { SettingsPage } from './pages/SettingsPage';
import { useDailyLog } from './hooks/useDailyLog';
import { useSettings } from './hooks/useSettings';

type Tab = 'log' | 'summary' | 'history' | 'settings';

export default function App() {
  const [tab, setTab] = useState<Tab>('log');
  const { log, addEntry, removeEntry } = useDailyLog();
  const { settings, updateSettings } = useSettings();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col max-w-lg mx-auto">
      <Header />
      <main className="flex-1 p-4 pb-24 overflow-y-auto">
        {tab === 'log' && <LoggerPage log={log} onAdd={addEntry} onRemove={removeEntry} />}
        {tab === 'summary' && <SummaryPage log={log} settings={settings} />}
        {tab === 'history' && <HistoryPage settings={settings} />}
        {tab === 'settings' && <SettingsPage settings={settings} onUpdate={updateSettings} />}
      </main>
      <NavTabs active={tab} onChange={setTab} />
    </div>
  );
}
