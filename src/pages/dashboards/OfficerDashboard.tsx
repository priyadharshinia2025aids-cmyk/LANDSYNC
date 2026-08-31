import { useNavigate } from "react-router-dom";
import { AlertTriangle, ClipboardList, CheckCircle, Clock, ArrowRight } from "lucide-react";
import { DashboardCard, SectionCard } from "../../components/ui/Card";
import { DataTable } from "../../components/ui/Table";
import { StatusBadge, RiskBadge } from "../../components/ui/Badge";
import { DEMO_APPLICATIONS, DEMO_PARCELS } from "../../data/demo";
import type { Application, Parcel } from "../../types";

export default function OfficerDashboard() {
  const navigate = useNavigate();
  const pending = DEMO_APPLICATIONS.filter((a) => a.status === "under_review" || a.status === "submitted");
  const highRisk = DEMO_PARCELS.filter((p) => p.riskLevel === "HIGH" || p.riskLevel === "CRITICAL");

  const appColumns = [
    { key: "id", label: "Application ID", render: (row: Application) => <span className="font-mono text-xs text-blue-700 dark:text-blue-400">{row.id}</span> },
    { key: "parcelId", label: "Parcel", render: (row: Application) => <span className="font-mono text-xs">{row.parcelId}</span> },
    { key: "applicantName", label: "Applicant" },
    { key: "status", label: "Status", render: (row: Application) => <StatusBadge status={row.status as never} /> },
    { key: "risk", label: "Risk", render: (row: Application) => {
      const parcel = DEMO_PARCELS.find((p) => p.id === row.parcelId);
      return parcel ? <RiskBadge level={parcel.riskLevel} /> : null;
    }},
    { key: "updatedAt", label: "Updated", render: (row: Application) => <span className="text-xs text-gray-500 font-mono">{new Date(row.updatedAt).toLocaleDateString("en-IN")}</span> },
  ];

  const parcelColumns = [
    { key: "id", label: "Parcel ID", render: (row: Parcel) => <span className="font-mono text-xs text-blue-700 dark:text-blue-400">{row.id}</span> },
    { key: "ownerName", label: "Owner" },
    { key: "riskScore", label: "Risk Score", sortable: true, render: (row: Parcel) => <span className="font-mono text-sm font-bold text-red-600 dark:text-red-400">{row.riskScore}</span> },
    { key: "riskLevel", label: "Level", render: (row: Parcel) => <RiskBadge level={row.riskLevel} /> },
    { key: "district", label: "District" },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Officer Dashboard</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Case Review Queue — Chennai North Taluk</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <DashboardCard icon={ClipboardList} label="Pending Review" value={pending.length} iconColor="text-amber-600" iconBg="bg-amber-50 dark:bg-amber-900/20" />
        <DashboardCard icon={AlertTriangle} label="High Risk Cases" value={highRisk.length} iconColor="text-red-600" iconBg="bg-red-50 dark:bg-red-900/20" />
        <DashboardCard icon={CheckCircle} label="Approved Today" value={1} trend={0} trendLabel="vs yesterday" iconColor="text-emerald-600" iconBg="bg-emerald-50 dark:bg-emerald-900/20" />
        <DashboardCard icon={Clock} label="Avg Processing" value="3.2d" iconColor="text-blue-600" iconBg="bg-blue-50 dark:bg-blue-900/20" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <SectionCard
          title="Pending Cases"
          subtitle={`${pending.length} awaiting action`}
          action={
            <button onClick={() => navigate("/officer/cases")} className="text-xs text-blue-600 dark:text-blue-400 flex items-center gap-1 hover:underline">
              View all <ArrowRight className="w-3 h-3" />
            </button>
          }
          noPad
        >
          <DataTable
            columns={appColumns as never}
            data={pending as never[]}
            keyField="id"
            onRowClick={(row) => navigate(`/officer/cases/${(row as Application).id}`)}
          />
        </SectionCard>

        <SectionCard
          title="High Risk Parcels"
          subtitle="Sorted by risk score"
          action={
            <button onClick={() => navigate("/parcels")} className="text-xs text-blue-600 dark:text-blue-400 flex items-center gap-1 hover:underline">
              View all <ArrowRight className="w-3 h-3" />
            </button>
          }
          noPad
        >
          <DataTable
            columns={parcelColumns as never}
            data={highRisk as never[]}
            keyField="id"
            onRowClick={(row) => navigate(`/parcels/${(row as Parcel).id}`)}
          />
        </SectionCard>
      </div>
    </div>
  );
}
