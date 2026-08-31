import { useState } from "react";
import { Edit2, Check, X } from "lucide-react";
import type { OCRField as OCRFieldType } from "../../types";

export function OCRField({ field, onCorrect }: { field: OCRFieldType; onCorrect?: (key: string, value: string) => void }) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(field.correctedValue ?? field.extractedValue);

  const confidenceColor =
    field.confidence === "HIGH"
      ? "text-emerald-600 dark:text-emerald-400"
      : field.confidence === "MEDIUM"
      ? "text-amber-600 dark:text-amber-400"
      : "text-red-600 dark:text-red-400";

  const confidenceBg =
    field.confidence === "HIGH"
      ? "bg-emerald-500"
      : field.confidence === "MEDIUM"
      ? "bg-amber-500"
      : "bg-red-500";

  const handleSave = () => {
    onCorrect?.(field.key, editValue);
    setEditing(false);
  };

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-3 bg-white dark:bg-gray-800">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{field.label}</span>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-mono ${confidenceColor}`}>{field.confidence} {field.confidenceScore}%</span>
          <div className="w-12 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div className={`h-full rounded-full ${confidenceBg}`} style={{ width: `${field.confidenceScore}%` }} />
          </div>
          {!editing && onCorrect && (
            <button onClick={() => setEditing(true)} className="p-0.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
              <Edit2 className="w-3 h-3 text-gray-400" />
            </button>
          )}
        </div>
      </div>

      {editing ? (
        <div className="flex gap-2 mt-1">
          <input
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            className="flex-1 text-sm font-mono bg-white dark:bg-gray-900 border border-blue-400 rounded px-2 py-1 text-gray-900 dark:text-white focus:outline-none"
            autoFocus
          />
          <button onClick={handleSave} className="p-1 rounded bg-emerald-100 dark:bg-emerald-900/40 hover:bg-emerald-200">
            <Check className="w-3 h-3 text-emerald-700 dark:text-emerald-400" />
          </button>
          <button onClick={() => setEditing(false)} className="p-1 rounded bg-gray-100 dark:bg-gray-700 hover:bg-gray-200">
            <X className="w-3 h-3 text-gray-500" />
          </button>
        </div>
      ) : (
        <div className="mt-1">
          <p className={`text-sm font-mono font-semibold ${field.correctedValue ? "text-blue-700 dark:text-blue-400" : "text-gray-900 dark:text-white"}`}>
            {field.correctedValue ?? field.extractedValue}
          </p>
          {field.recordValue !== undefined && (
            <div className="flex items-center gap-1 mt-1">
              {field.matchesRecord ? (
                <span className="text-xs text-emerald-600 dark:text-emerald-400">✓ Matches land record</span>
              ) : (
                <span className="text-xs text-red-600 dark:text-red-400">✗ Record: {field.recordValue}</span>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default OCRField;
