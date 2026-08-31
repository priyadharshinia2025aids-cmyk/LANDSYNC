import { useState } from "react";
import { DEMO_AUDIT_LOGS } from "../../data/demo";
import { DataTable } from "../../components/ui/Table";
import type { AuditLog } from "../../types";

const ROLE_BADGE: Record<string, string> = {
  citizen: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
  officer: "bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300",
  admin: "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300",
  superadmin: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
};

export default function AuditLogs() {
  const [search, setSearch] = useState("");
  const logs = search
    ? DEMO_AUDIT_LOGS.filter((l) => l.userName.toLowerCase().includes(search.toLowerCase()) || l.action.toLowerCase().includes(search.toLowerCase()) || l.resourceId.toLowerCase().includes(search.toLowerCase()))
    : DEMO_AUDIT_LOGS;

  const columns = [
    { key: "timestamp", label: "Timestamp", sortable: true, render: (row: AuditLog) => <span className="text-xs font-mono text-gray-500 dark:text-gray-400">{new Date(row.timestamp).toLocaleString("en-IN")}</span> },
    { key: "userName", label: "User", render: (row: AuditLog) => (
      <div>
        <p className="text-xs font-semibold text-gray-900 dark:text-white">{row.userName}</p>
        <span className={`text-[10px] font-mono px-1 py-0.5 rounded uppercase ${ROLE_BADGE[row.userRole] ?? ""}`}>{row.userRole}</span>
      </div>
    )},
    { key: "action", label: "Action", render: (row: AuditLog) => <span className="text-xs font-mono bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded">{row.action}</span> },
    { key: "resource", label: "Resource", render: (row: AuditLog) => <span className="text-xs text-gray-600 dark:text-gray-400">{row.resource}</span> },
    { key: "resourceId", label: "Resource ID", render: (row: AuditLog) => <span className="text-xs font-mono text-blue-600 dark:text-blue-400">{row.resourceId}</span> },
    { key: "ipAddress", label: "IP", render: (row: AuditLog) => <span className="text-xs font-mono text-gray-400">{row.ipAddress}</span> },
    { key: "detail", label: "Detail", render: (row: AuditLog) => <span className="text-xs text-gray-500 dark:text-gray-400">{row.detail ?? "—"}</span> },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Audit Logs</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Tamper-evident log of all platform actions</p>
      </div>

      <div className="mb-4">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter by user, action, or resource ID..."
          className="input-field max-w-sm"
        />
      </div>

      <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
        <DataTable columns={columns as never} data={logs as never[]} keyField="id" pageSize={10} emptyMessage="No audit logs match your filter" />
      </div>
    </div>
  );
}
