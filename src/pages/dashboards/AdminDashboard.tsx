import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { Database, Users, FileText, ShieldCheck, AlertTriangle } from "lucide-react";
import { DashboardCard, SectionCard } from "../../components/ui/Card";
import { DataTable } from "../../components/ui/Table";
import { DataFreshnessBadge } from "../../components/ui/Badge";
import { DEMO_DATA_SOURCES, DEMO_PARCELS, DEMO_APPLICATIONS } from "../../data/demo";
import type { DataSource } from "../../types";

const STATUS_PIE = [
  { name: "Approved", value: 1, color: "#10b981" },
  { name: "Under Review", value: 1, color: "#f59e0b" },
  { name: "Correction Req.", value: 1, color: "#f97316" },
];

const DISTRICT_BAR = [
  { district: "Chennai", applications: 18 },
  { district: "Chengalpattu", applications: 12 },
  { district: "Tiruvallur", applications: 9 },
  { district: "Kancheepuram", applications: 7 },
  { district: "Vellore", applications: 5 },
];

const RISK_DIST = [
  { label: "Low (0-39)", count: 2, color: "#10b981" },
  { label: "Med (40-69)", count: 3, color: "#f59e0b" },
  { label: "High (70-89)", count: 1, color: "#ef4444" },
  { label: "Critical (90+)", count: 0, color: "#7f1d1d" },
];

const TREND_DATA = [
  { month: "Mar", applications: 28, resolved: 22 },
  { month: "Apr", applications: 35, resolved: 30 },
  { month: "May", applications: 42, resolved: 38 },
  { month: "Jun", applications: 31, resolved: 29 },
  { month: "Jul", applications: 38, resolved: 35 },
  { month: "Aug", applications: 15, resolved: 12 },
];

const dsColumns = [
  { key: "name", label: "Data Source", render: (row: DataSource) => <span className="font-semibold text-sm text-gray-900 dark:text-white">{row.name}</span> },
  { key: "status", label: "Status", render: (row: DataSource) => {
    const colors: Record<string, string> = { connected: "text-emerald-600", error: "text-red-600", syncing: "text-blue-600", stale: "text-amber-600" };
    return <span className={`text-xs font-mono font-semibold ${colors[row.status] ?? ""}`}>{row.status.toUpperCase()}</span>;
  }},
  { key: "freshnessScore", label: "Freshness", render: (row: DataSource) => <DataFreshnessBadge score={row.freshnessScore} /> },
  { key: "recordCount", label: "Records", render: (row: DataSource) => <span className="font-mono text-xs">{row.recordCount.toLocaleString()}</span> },
  { key: "lastSync", label: "Last Sync", render: (row: DataSource) => <span className="text-xs text-gray-500 font-mono">{new Date(row.lastSync).toLocaleDateString("en-IN")}</span> },
];

export default function AdminDashboard() {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Analytics Dashboard</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Tamil Nadu Land Registration — August 2026</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <DashboardCard icon={Database} label="Total Parcels" value={DEMO_PARCELS.length.toString()} trend={4} trendLabel="this month" iconColor="text-blue-600" iconBg="bg-blue-50 dark:bg-blue-900/20" />
        <DashboardCard icon={ShieldCheck} label="Verified" value={DEMO_PARCELS.filter((p) => p.status === "verified").length} iconColor="text-emerald-600" iconBg="bg-emerald-50 dark:bg-emerald-900/20" />
        <DashboardCard icon={FileText} label="Applications" value={DEMO_APPLICATIONS.length} trend={8} trendLabel="this month" iconColor="text-purple-600" iconBg="bg-purple-50 dark:bg-purple-900/20" />
        <DashboardCard icon={AlertTriangle} label="High Risk" value={DEMO_PARCELS.filter((p) => p.riskLevel === "HIGH").length} iconColor="text-red-600" iconBg="bg-red-50 dark:bg-red-900/20" />
        <DashboardCard icon={Users} label="Active Users" value="247" trend={12} trendLabel="this week" iconColor="text-teal-600" iconBg="bg-teal-50 dark:bg-teal-900/20" />
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Application status pie */}
        <SectionCard title="Applications by Status">
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={STATUS_PIE} cx="50%" cy="50%" outerRadius={70} dataKey="value" label={({ name }) => name} labelLine={false} fontSize={11}>
                {STATUS_PIE.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </SectionCard>

        {/* District bar */}
        <SectionCard title="Applications by District">
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={DISTRICT_BAR} margin={{ left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="district" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="applications" fill="#1a3a5c" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </SectionCard>

        {/* Risk distribution */}
        <SectionCard title="Risk Distribution">
          <div className="space-y-3 mt-2">
            {RISK_DIST.map((r) => (
              <div key={r.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-600 dark:text-gray-400">{r.label}</span>
                  <span className="font-mono font-semibold text-gray-900 dark:text-white">{r.count} parcels</span>
                </div>
                <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${(r.count / 6) * 100}%`, backgroundColor: r.color }} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      {/* Processing time trend */}
      <SectionCard title="Application Volume Trend" subtitle="Applications submitted vs resolved (2026)">
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={TREND_DATA}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Line type="monotone" dataKey="applications" stroke="#1a3a5c" strokeWidth={2} dot={{ r: 3 }} name="Submitted" />
            <Line type="monotone" dataKey="resolved" stroke="#0d7377" strokeWidth={2} dot={{ r: 3 }} name="Resolved" />
          </LineChart>
        </ResponsiveContainer>
      </SectionCard>

      {/* Data sources table */}
      <SectionCard title="Data Source Health" subtitle="Connected external systems" noPad>
        <DataTable columns={dsColumns as never} data={DEMO_DATA_SOURCES as never[]} keyField="id" pageSize={6} />
      </SectionCard>
    </div>
  );
}
