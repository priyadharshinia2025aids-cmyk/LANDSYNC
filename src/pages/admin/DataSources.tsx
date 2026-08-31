import { useState } from "react";
import { RefreshCw, CheckCircle, XCircle, AlertTriangle, Clock } from "lucide-react";
import { DEMO_DATA_SOURCES } from "../../data/demo";
import { DataFreshnessBadge } from "../../components/ui/Badge";
import { useToast } from "../../components/ui/Toast";
import type { DataSource } from "../../types";

const STATUS_ICONS = {
  connected: CheckCircle,
  error: XCircle,
  syncing: Clock,
  stale: AlertTriangle,
};

const STATUS_COLORS = {
  connected: "text-emerald-500",
  error: "text-red-500",
  syncing: "text-blue-500",
  stale: "text-amber-500",
};

export default function DataSources() {
  const { showToast } = useToast();
  const [sources, setSources] = useState(DEMO_DATA_SOURCES);
  const [syncing, setSyncing] = useState<string | null>(null);

  const handleSync = async (id: string) => {
    setSyncing(id);
    setSources((prev) => prev.map((s) => s.id === id ? { ...s, status: "syncing" } : s));
    await new Promise((r) => setTimeout(r, 2000));
    setSources((prev) => prev.map((s) => s.id === id ? { ...s, status: "connected", lastSync: new Date().toISOString(), freshnessScore: 99 } : s));
    setSyncing(null);
    showToast({ type: "success", title: "Sync complete", message: "Data source successfully synchronized." });
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Data Sources</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Manage connected government data systems</p>
      </div>

      <div className="space-y-3">
        {sources.map((ds: DataSource) => {
          const Icon = STATUS_ICONS[ds.status];
          return (
            <div key={ds.id} className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <Icon className={`w-5 h-5 ${STATUS_COLORS[ds.status]} mt-0.5 flex-shrink-0 ${ds.status === "syncing" ? "animate-spin" : ""}`} />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{ds.name}</h3>
                      <DataFreshnessBadge score={ds.freshnessScore} />
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{ds.description}</p>
                    <div className="flex gap-4 mt-2">
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        Records: <span className="font-mono font-semibold text-gray-900 dark:text-white">{ds.recordCount > 0 ? ds.recordCount.toLocaleString() : "N/A"}</span>
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        Last sync: <span className="font-mono">{new Date(ds.lastSync).toLocaleString("en-IN")}</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`text-xs font-mono font-semibold uppercase ${STATUS_COLORS[ds.status]}`}>{ds.status}</span>
                  <button
                    onClick={() => handleSync(ds.id)}
                    disabled={syncing === ds.id}
                    className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-md text-xs text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3 h-3 ${syncing === ds.id ? "animate-spin" : ""}`} />
                    {syncing === ds.id ? "Syncing..." : "Sync Now"}
                  </button>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${ds.freshnessScore >= 90 ? "bg-emerald-500" : ds.freshnessScore >= 70 ? "bg-amber-500" : "bg-red-500"}`}
                    style={{ width: `${ds.freshnessScore}%` }}
                  />
                </div>
                <span className="text-xs font-mono text-gray-500 dark:text-gray-400 w-10 text-right">{ds.freshnessScore}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
