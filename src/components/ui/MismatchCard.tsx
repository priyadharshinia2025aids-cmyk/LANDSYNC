import { AlertTriangle, AlertCircle } from "lucide-react";
import type { Mismatch } from "../../types";

export function MismatchCard({ mismatch }: { mismatch: Mismatch }) {
  const isHigh = mismatch.severity === "HIGH" || mismatch.severity === "CRITICAL";
  return (
    <div className={`border rounded-lg p-4 ${isHigh ? "border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/10" : "border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-900/10"}`}>
      <div className="flex items-start gap-3">
        {isHigh ? (
          <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
        ) : (
          <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
        )}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm font-semibold text-gray-900 dark:text-white">{mismatch.field}</span>
            <span className={`text-xs font-mono px-1.5 py-0.5 rounded ${isHigh ? "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300" : "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300"}`}>
              {mismatch.severity}
            </span>
            {mismatch.autoDetected && (
              <span className="text-xs bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300 px-1.5 py-0.5 rounded font-mono">AI</span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 mb-2">
            <div className="bg-white dark:bg-gray-800 rounded p-2 border border-red-200 dark:border-red-700">
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">Document</p>
              <p className="text-sm font-mono font-semibold text-red-700 dark:text-red-400">{mismatch.documentValue}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded p-2 border border-emerald-200 dark:border-emerald-700">
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">Land Record</p>
              <p className="text-sm font-mono font-semibold text-emerald-700 dark:text-emerald-400">{mismatch.recordValue}</p>
            </div>
          </div>

          <p className="text-xs text-gray-600 dark:text-gray-400">{mismatch.explanation}</p>
        </div>
      </div>
    </div>
  );
}

export default MismatchCard;
