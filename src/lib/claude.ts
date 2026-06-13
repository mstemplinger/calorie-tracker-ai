import type { FoodEntry } from '../types';

type FoodResult = Omit<FoodEntry, 'id' | 'timestamp' | 'description'>;

const SYSTEM_PROMPT = `You are a nutrition expert. When given a food description, return ONLY valid JSON with no markdown fences or extra text. Use this exact schema:
{
  "name": string,
  "calories": number,
  "protein_g": number,
  "carbs_g": number,
  "fat_g": number,
  "confidence": "high" | "medium" | "low"
}
Use realistic average values for typical serving sizes. If the description is vague or unknown, set confidence to "low".`;

export async function analyzeFood(description: string): Promise<FoodResult> {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY as string | undefined;
  if (!apiKey) throw new Error('VITE_ANTHROPIC_API_KEY is not set');

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: 256,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: description }],
    }),
  });

  if (res.status === 429) throw new Error('Rate limited — wait a moment and try again');
  if (!res.ok) throw new Error(`API error ${res.status}: ${await res.text()}`);

  const data = await res.json();
  const text: string = data.content?.[0]?.text ?? '';

  try {
    return JSON.parse(text) as FoodResult;
  } catch {
    throw new Error(`Could not parse AI response: ${text}`);
  }
}
