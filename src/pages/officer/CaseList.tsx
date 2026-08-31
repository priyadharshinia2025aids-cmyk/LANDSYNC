import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DEMO_APPLICATIONS, DEMO_PARCELS } from "../../data/demo";
import { DataTable } from "../../components/ui/Table";
import { StatusBadge, RiskBadge } from "../../components/ui/Badge";
import type { Application } from "../../types";

export default function CaseList() {
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState("");

  let cases = statusFilter
    ? DEMO_APPLICATIONS.filter((a) => a.status === statusFilter)
    : DEMO_APPLICATIONS;

  // Sort by risk score
  const sorted = [...cases].sort((a, b) => {
    const pa = DEMO_PARCELS.find((p) => p.id === a.parcelId);
    const pb = DEMO_PARCELS.find((p) => p.id === b.parcelId);
    return (pb?.riskScore ?? 0) - (pa?.riskScore ?? 0);
  });

  const columns = [
    { key: "id", label: "Application ID", render: (row: Application) => <span className="font-mono text-xs text-blue-700 dark:text-blue-400">{row.id}</span> },
    { key: "parcelId", label: "Parcel", render: (row: Application) => <span className="font-mono text-xs">{row.parcelId}</span> },
    { key: "applicantName", label: "Applicant" },
    { key: "type", label: "Type", render: (row: Application) => <span className="text-xs capitalize">{row.type.replace(/_/g, " ")}</span> },
    { key: "risk", label: "Risk", render: (row: Application) => {
      const p = DEMO_PARCELS.find((pp) => pp.id === row.parcelId);
      return p ? <div className="flex items-center gap-2"><span className="font-mono text-sm font-bold text-red-600 dark:text-red-400">{p.riskScore}</span><RiskBadge level={p.riskLevel} /></div> : null;
    }},
    { key: "status", label: "Status", render: (row: Application) => <StatusBadge status={row.status as never} /> },
    { key: "updatedAt", label: "Updated", render: (row: Application) => <span className="text-xs text-gray-500 font-mono">{new Date(row.updatedAt).toLocaleDateString("en-IN")}</span> },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">My Cases</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Sorted by risk score — highest priority first</p>
      </div>

      <div className="flex gap-2 mb-4 flex-wrap">
        {["", "submitted", "under_review", "approved", "rejected", "correction_requested"].map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${statusFilter === s ? "bg-[#1a3a5c] dark:bg-blue-600 text-white" : "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-400"}`}
          >
            {s === "" ? "All" : s.replace(/_/g, " ")}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
        <DataTable
          columns={columns as never}
          data={sorted as never[]}
          keyField="id"
          pageSize={10}
          onRowClick={(row) => navigate(`/officer/cases/${(row as Application).id}`)}
        />
      </div>
    </div>
  );
}
