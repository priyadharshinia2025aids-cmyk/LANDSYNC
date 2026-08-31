import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { DEMO_APPLICATIONS } from "../../data/demo";
import { DataTable } from "../../components/ui/Table";
import { StatusBadge } from "../../components/ui/Badge";
import type { Application, ApplicationStatus } from "../../types";

export default function ApplicationList() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState<ApplicationStatus | "">("");

  let apps = user?.role === "citizen"
    ? DEMO_APPLICATIONS.filter((a) => a.applicantId === user.id)
    : DEMO_APPLICATIONS;

  if (statusFilter) apps = apps.filter((a) => a.status === statusFilter);

  const columns = [
    { key: "id", label: "Application ID", sortable: true, render: (row: Application) => <span className="font-mono text-xs text-blue-700 dark:text-blue-400">{row.id}</span> },
    { key: "type", label: "Type", render: (row: Application) => <span className="text-xs capitalize">{row.type.replace(/_/g, " ")}</span> },
    { key: "parcelId", label: "Parcel", render: (row: Application) => <span className="font-mono text-xs">{row.parcelId}</span> },
    { key: "applicantName", label: "Applicant" },
    { key: "status", label: "Status", render: (row: Application) => <StatusBadge status={row.status as never} /> },
    { key: "submittedAt", label: "Submitted", sortable: true, render: (row: Application) => <span className="text-xs text-gray-500 font-mono">{new Date(row.submittedAt).toLocaleDateString("en-IN")}</span> },
    { key: "updatedAt", label: "Updated", sortable: true, render: (row: Application) => <span className="text-xs text-gray-500 font-mono">{new Date(row.updatedAt).toLocaleDateString("en-IN")}</span> },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Applications</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{apps.length} applications</p>
        </div>
        <button
          onClick={() => navigate("/applications/new")}
          className="flex items-center gap-2 bg-[#1a3a5c] dark:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90"
        >
          <Plus className="w-4 h-4" /> New Application
        </button>
      </div>

      {/* Status filter */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {(["", "submitted", "under_review", "approved", "rejected", "correction_requested"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s as ApplicationStatus | "")}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${statusFilter === s ? "bg-[#1a3a5c] dark:bg-blue-600 text-white" : "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-400"}`}
          >
            {s === "" ? "All" : s.replace(/_/g, " ")}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
        <DataTable
          columns={columns as never}
          data={apps as never[]}
          keyField="id"
          pageSize={10}
          onRowClick={(row) => navigate(`/applications/${(row as Application).id}`)}
          emptyMessage="No applications found"
        />
      </div>
    </div>
  );
}
