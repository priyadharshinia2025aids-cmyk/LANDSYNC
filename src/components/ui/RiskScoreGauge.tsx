import type { RiskScore } from "../../types";

interface RiskScoreGaugeProps {
  riskScore: RiskScore;
  compact?: boolean;
}

export function RiskScoreGauge({ riskScore, compact }: RiskScoreGaugeProps) {
  const { total, level, factors } = riskScore;

  const color =
    total >= 70 ? "#ef4444" : total >= 40 ? "#f59e0b" : "#10b981";

  const bgClass =
    total >= 70
      ? "bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800"
      : total >= 40
      ? "bg-amber-50 dark:bg-amber-900/10 border-amber-200 dark:border-amber-800"
      : "bg-emerald-50 dark:bg-emerald-900/10 border-emerald-200 dark:border-emerald-800";

  const levelClass =
    total >= 70
      ? "text-red-700 dark:text-red-400"
      : total >= 40
      ? "text-amber-700 dark:text-amber-400"
      : "text-emerald-700 dark:text-emerald-400";

  // SVG arc
  const radius = 36;
  const circumference = Math.PI * radius;
  const dashOffset = circumference - (total / 100) * circumference;

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <div className={`text-xl font-bold font-mono ${levelClass}`}>{total}</div>
        <div>
          <div className={`text-xs font-semibold ${levelClass}`}>{level} RISK</div>
          <div className="w-20 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div className="h-full rounded-full transition-all" style={{ width: `${total}%`, backgroundColor: color }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`border rounded-lg p-5 ${bgClass}`}>
      <div className="flex items-start gap-6">
        {/* SVG gauge */}
        <div className="flex-shrink-0">
          <svg width="90" height="52" viewBox="0 0 90 52">
            <path
              d="M 9 45 A 36 36 0 0 1 81 45"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d="M 9 45 A 36 36 0 0 1 81 45"
              fill="none"
              stroke={color}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
            />
            <text x="45" y="40" textAnchor="middle" fontSize="16" fontWeight="700" fill={color} fontFamily="JetBrains Mono, monospace">
              {total}
            </text>
          </svg>
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-2 mb-3">
            <span className={`text-lg font-bold ${levelClass}`}>{level} RISK</span>
            <span className="text-xs text-gray-500 dark:text-gray-400">out of 100</span>
          </div>

          <div className="space-y-2">
            {factors.map((factor, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="text-xs text-gray-700 dark:text-gray-300">{factor.label}</span>
                    <span className="text-xs font-mono font-semibold text-gray-900 dark:text-white">+{factor.score}</span>
                  </div>
                  <div className="h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${(factor.score / 40) * 100}%`, backgroundColor: color }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default RiskScoreGauge;
