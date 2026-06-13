interface Props {
  protein: number;
  carbs: number;
  fat: number;
}

export function MacroPie({ protein, carbs, fat }: Props) {
  const total = protein + carbs + fat;

  if (total === 0) {
    return (
      <div className="w-32 h-32 rounded-full bg-gray-100 flex items-center justify-center text-xs text-gray-400">
        No data
      </div>
    );
  }

  const pP = (protein / total) * 100;
  const pC = (carbs / total) * 100;
  // fat is the remainder

  const gradient = `conic-gradient(
    #10b981 0% ${pP}%,
    #f59e0b ${pP}% ${pP + pC}%,
    #f87171 ${pP + pC}% 100%
  )`;

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="w-32 h-32 rounded-full"
        style={{ background: gradient }}
      />
      <div className="flex gap-3 text-xs text-gray-600">
        <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />Protein</span>
        <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />Carbs</span>
        <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block" />Fat</span>
      </div>
    </div>
  );
}
