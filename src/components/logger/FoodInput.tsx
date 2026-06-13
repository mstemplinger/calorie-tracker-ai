import { useState } from 'react';
import { analyzeFood } from '../../lib/claude';
import type { FoodEntry } from '../../types';

interface Props {
  onAdd: (entry: FoodEntry) => void;
}

export function FoodInput({ onAdd }: Props) {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleAnalyze() {
    if (!text.trim()) return;
    setLoading(true);
    setError('');
    try {
      const result = await analyzeFood(text.trim());
      onAdd({
        ...result,
        id: crypto.randomUUID(),
        timestamp: Date.now(),
        description: text.trim(),
      });
      setText('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
      <p className="text-sm font-medium text-gray-700 mb-2">What did you eat?</p>
      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="e.g. 2 scrambled eggs with toast and butter"
        rows={3}
        className="w-full rounded-xl border border-gray-200 p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-emerald-400 placeholder-gray-400"
        onKeyDown={e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleAnalyze(); }}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
      <button
        onClick={handleAnalyze}
        disabled={loading || !text.trim()}
        className="mt-2 w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-xl py-2.5 text-sm transition-colors flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <span className="animate-spin inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
            Analyzing…
          </>
        ) : '🔍 Analyze with AI'}
      </button>
    </div>
  );
}
