import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Sun, Moon } from "lucide-react";
import { DEMO_APPLICATIONS } from "../../data/demo";
import { StatusBadge } from "../../components/ui/Badge";
import { Timeline } from "../../components/ui/Timeline";
import { useTheme } from "../../hooks/useTheme";
import type { Application } from "../../types";

export default function StatusTracker() {
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<Application | null | "not_found">(null);

  const search = () => {
    const found = DEMO_APPLICATIONS.find((a) => a.id.toLowerCase() === query.toLowerCase().trim());
    setResult(found ?? "not_found");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0B1220]">
      <header className="bg-white dark:bg-[#111827] border-b border-gray-200 dark:border-gray-700 px-6 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-7 h-7 bg-[#1a3a5c] dark:bg-blue-600 rounded flex items-center justify-center">
            <span className="text-white text-[10px] font-bold">LR</span>
          </div>
          <span className="text-sm font-bold text-[#1a3a5c] dark:text-white">LandVerify</span>
        </Link>
        <button onClick={toggleTheme} className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400">
          {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </header>

      <div className="max-w-xl mx-auto px-6 py-12">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 text-center">Track Application</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-8 text-center">Enter your application ID to check status. No login required.</p>

        <div className="flex gap-3 mb-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && search()}
            placeholder="e.g. APP-2026-04821"
            className="flex-1 px-4 py-2.5 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
          />
          <button onClick={search} className="flex items-center gap-2 bg-[#1a3a5c] dark:bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:opacity-90">
            <Search className="w-4 h-4" /> Track
          </button>
        </div>

        <p className="text-xs text-gray-400 dark:text-gray-500 mb-6 text-center font-mono">Try: APP-2026-04821</p>

        {result === "not_found" && (
          <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-lg p-4 text-center">
            <p className="text-sm text-red-700 dark:text-red-400">No application found with ID: <span className="font-mono">{query}</span></p>
          </div>
        )}

        {result && result !== "not_found" && (
          <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-xl p-5 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-mono text-blue-600 dark:text-blue-400">{result.id}</p>
                <h2 className="text-base font-bold text-gray-900 dark:text-white capitalize mt-0.5">{result.type.replace(/_/g, " ")}</h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">Parcel: <span className="font-mono">{result.parcelId}</span></p>
              </div>
              <StatusBadge status={result.status as never} />
            </div>

            {result.remarks && (
              <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800 rounded-lg p-3">
                <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 mb-0.5">Remarks from Officer</p>
                <p className="text-sm text-amber-800 dark:text-amber-300">{result.remarks}</p>
              </div>
            )}

            <div>
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Timeline</h3>
              <Timeline events={result.timeline} />
            </div>

            <p className="text-xs text-gray-400 dark:text-gray-500 text-center">
              Last updated: {new Date(result.updatedAt).toLocaleString("en-IN")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
