import type { OCRField } from "../../types";

export function ComparisonTable({ fields }: { fields: OCRField[] }) {
  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
      <div className="grid grid-cols-3 bg-gray-50 dark:bg-gray-800 px-4 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
        <span>Field</span>
        <span>From Document (OCR)</span>
        <span>Land Record Value</span>
      </div>
      <div className="divide-y divide-gray-100 dark:divide-gray-700">
        {fields.map((f) => (
          <div key={f.key} className={`grid grid-cols-3 px-4 py-3 ${f.recordValue !== undefined && !f.matchesRecord ? "bg-red-50/50 dark:bg-red-900/5" : ""}`}>
            <span className="text-sm text-gray-600 dark:text-gray-400">{f.label}</span>
            <span className={`text-sm font-mono font-semibold ${f.recordValue !== undefined && !f.matchesRecord ? "text-red-700 dark:text-red-400" : "text-gray-900 dark:text-white"}`}>
              {f.correctedValue ?? f.extractedValue}
            </span>
            <span className="text-sm font-mono text-gray-600 dark:text-gray-300">
              {f.recordValue !== undefined ? (
                <span className={f.matchesRecord ? "text-emerald-700 dark:text-emerald-400" : "text-emerald-600 dark:text-emerald-400"}>
                  {f.matchesRecord ? "✓ " : ""}{f.recordValue}
                </span>
              ) : (
                <span className="text-gray-400 dark:text-gray-500 italic">N/A</span>
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ComparisonTable;
