import { useNavigate } from "react-router-dom";
import { FileText, ClipboardList, Map, Search, Bell, ArrowRight } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { DashboardCard, SectionCard } from "../../components/ui/Card";
import { DataTable } from "../../components/ui/Table";
import { NotificationPanel } from "../../components/ui/NotificationPanel";
import { StatusBadge } from "../../components/ui/Badge";
import { DEMO_APPLICATIONS, DEMO_NOTIFICATIONS } from "../../data/demo";
import type { Application } from "../../types";

const STATUS_LABELS: Record<string, string> = {
  submitted: "Submitted",
  under_review: "Under Review",
  approved: "Approved",
  rejected: "Rejected",
  correction_requested: "Correction Required",
  on_hold: "On Hold",
};

export default function CitizenDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const myApps = DEMO_APPLICATIONS.filter((a) => a.applicantId === user?.id);
  const myNotifs = DEMO_NOTIFICATIONS.filter((n) => n.userId === user?.id);
  const unread = myNotifs.filter((n) => !n.read).length;

  const appColumns = [
    { key: "id", label: "Application ID", sortable: true, render: (row: Application) => <span className="font-mono text-xs text-blue-700 dark:text-blue-400">{row.id}</span> },
    { key: "type", label: "Type", render: (row: Application) => <span className="text-xs capitalize">{row.type.replace("_", " ")}</span> },
    { key: "parcelId", label: "Parcel", render: (row: Application) => <span className="font-mono text-xs">{row.parcelId}</span> },
    { key: "status", label: "Status", render: (row: Application) => <StatusBadge status={row.status as never} /> },
    { key: "submittedAt", label: "Submitted", sortable: true, render: (row: Application) => <span className="text-xs text-gray-500 font-mono">{new Date(row.submittedAt).toLocaleDateString("en-IN")}</span> },
  ];

  const quickActions = [
    { icon: Search, label: "Search Parcel", desc: "Find land parcel by survey or owner", to: "/parcels", color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-900/20" },
    { icon: ClipboardList, label: "New Application", desc: "Submit mutation or registration", to: "/applications/new", color: "text-teal-600 dark:text-teal-400", bg: "bg-teal-50 dark:bg-teal-900/20" },
    { icon: FileText, label: "Upload Document", desc: "Upload deed or certificate", to: "/documents", color: "text-purple-600 dark:text-purple-400", bg: "bg-purple-50 dark:bg-purple-900/20" },
    { icon: Map, label: "GIS Explorer", desc: "View parcels on live map", to: "/gis", color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-900/20" },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Welcome */}
      <div>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">
          Welcome, {user?.name.split(" ")[0]}
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
          Citizen Portal — Tamil Nadu Land Registration System
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <DashboardCard icon={ClipboardList} label="My Applications" value={myApps.length} iconColor="text-blue-600 dark:text-blue-400" iconBg="bg-blue-50 dark:bg-blue-900/20" onClick={() => navigate("/applications")} />
        <DashboardCard icon={FileText} label="Under Review" value={myApps.filter((a) => a.status === "under_review").length} iconColor="text-amber-600 dark:text-amber-400" iconBg="bg-amber-50 dark:bg-amber-900/20" />
        <DashboardCard icon={ClipboardList} label="Approved" value={myApps.filter((a) => a.status === "approved").length} iconColor="text-emerald-600 dark:text-emerald-400" iconBg="bg-emerald-50 dark:bg-emerald-900/20" />
        <DashboardCard icon={Bell} label="Unread Alerts" value={unread} iconColor="text-red-600 dark:text-red-400" iconBg="bg-red-50 dark:bg-red-900/20" onClick={() => navigate("/notifications")} />
      </div>

      {/* Quick actions */}
      <SectionCard title="Quick Actions">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {quickActions.map((action) => (
            <button
              key={action.label}
              onClick={() => navigate(action.to)}
              className="flex flex-col items-start gap-2 p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-[var(--color-primary)] hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all text-left group"
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${action.bg}`}>
                <action.icon className={`w-4 h-4 ${action.color}`} />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">{action.label}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{action.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </SectionCard>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Applications table */}
        <div className="md:col-span-2">
          <SectionCard
            title="My Applications"
            action={
              <button onClick={() => navigate("/applications")} className="text-xs text-blue-600 dark:text-blue-400 flex items-center gap-1 hover:underline">
                View all <ArrowRight className="w-3 h-3" />
              </button>
            }
            noPad
          >
            <DataTable
              columns={appColumns as never}
              data={myApps as never[]}
              pageSize={5}
              keyField="id"
              onRowClick={(row) => navigate(`/applications/${(row as Application).id}`)}
              emptyMessage="No applications submitted yet"
            />
          </SectionCard>
        </div>

        {/* Notifications */}
        <SectionCard
          title="Notifications"
          subtitle={`${unread} unread`}
          action={
            <button onClick={() => navigate("/notifications")} className="text-xs text-blue-600 dark:text-blue-400 hover:underline">
              View all
            </button>
          }
          noPad
        >
          <NotificationPanel notifications={myNotifs} maxItems={4} />
        </SectionCard>
      </div>

      {STATUS_LABELS && null}
    </div>
  );
}
