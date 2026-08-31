interface DataHealthScoreProps {
  score: number;
  categories?: { label: string; available: boolean }[];
  compact?: boolean;
}

export function DataHealthScore({ score, categories, compact }: DataHealthScoreProps) {
  const color = score >= 80 ? "text-emerald-700 dark:text-emerald-400" : score >= 60 ? "text-amber-700 dark:text-amber-400" : "text-red-700 dark:text-red-400";
  const barColor = score >= 80 ? "bg-emerald-500" : score >= 60 ? "bg-amber-500" : "bg-red-500";

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <div className="w-20 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div className={`h-full rounded-full ${barColor}`} style={{ width: `${score}%` }} />
        </div>
        <span className={`text-sm font-mono font-bold ${color}`}>{score}%</span>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Data Health Score</span>
        <span className={`text-2xl font-bold font-mono ${color}`}>{score}%</span>
      </div>
      <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden mb-3">
        <div className={`h-full rounded-full transition-all ${barColor}`} style={{ width: `${score}%` }} />
      </div>
      {categories && (
        <div className="grid grid-cols-2 gap-1">
          {categories.map((cat) => (
            <div key={cat.label} className="flex items-center gap-1.5">
              <span className={`text-xs ${cat.available ? "text-emerald-500" : "text-red-500"}`}>{cat.available ? "✓" : "✗"}</span>
              <span className="text-xs text-gray-600 dark:text-gray-400">{cat.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DataHealthScore;
