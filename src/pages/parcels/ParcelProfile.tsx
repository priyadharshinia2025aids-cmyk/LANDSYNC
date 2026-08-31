import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MapPin, FileText, Shield, History, Map, User, ChevronLeft, Home } from "lucide-react";
import { getParcelById } from "../../services/parcelService";
import { DEMO_OWNERSHIP, DEMO_VERIFICATION } from "../../data/demo";
import { StatusBadge, RiskBadge } from "../../components/ui/Badge";
import { RiskScoreGauge } from "../../components/ui/RiskScoreGauge";
import { MismatchCard } from "../../components/ui/MismatchCard";
import { DataHealthScore } from "../../components/ui/DataHealthScore";
import { SectionCard } from "../../components/ui/Card";
import { EmptyState } from "../../components/ui/EmptyState";

type Tab = "overview" | "ownership" | "documents" | "verification" | "map";

const DATA_CATEGORIES = [
  { label: "Land Register", available: true },
  { label: "Patta/Chitta", available: true },
  { label: "Encumbrance", available: true },
  { label: "GIS Boundary", available: true },
  { label: "Owner Aadhaar", available: true },
  { label: "Court Records", available: false },
  { label: "Mutation Records", available: true },
  { label: "Adangal", available: false },
];

export default function ParcelProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>("overview");

  const parcel = getParcelById(id ?? "");
  const ownership = DEMO_OWNERSHIP.filter((o) => o.parcelId === id);
  const verification = id === "TN-001-124-2" ? DEMO_VERIFICATION : null;

  if (!parcel) {
    return (
      <div className="p-6">
        <EmptyState title="Parcel not found" description={`No parcel found with ID: ${id}`} action={<button onClick={() => navigate("/parcels")} className="btn-primary">Back to Search</button>} />
      </div>
    );
  }

  const tabs: { key: Tab; label: string; icon: React.ElementType }[] = [
    { key: "overview", label: "Overview", icon: Home },
    { key: "ownership", label: "Ownership", icon: User },
    { key: "documents", label: "Documents", icon: FileText },
    { key: "verification", label: "Verification", icon: Shield },
    { key: "map", label: "Map", icon: Map },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-4">
      {/* Breadcrumb */}
      <button onClick={() => navigate("/parcels")} className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200">
        <ChevronLeft className="w-4 h-4" /> Back to Search
      </button>

      {/* Header */}
      <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg p-5">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-sm text-blue-600 dark:text-blue-400 font-bold">{parcel.id}</span>
              <StatusBadge status={parcel.status} />
              <RiskBadge level={parcel.riskLevel} />
            </div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">{parcel.ownerName}</h1>
            <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 mt-1">
              <MapPin className="w-4 h-4" />
              <span>{parcel.village}, {parcel.taluk}, {parcel.district}</span>
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={() => navigate(`/verify?parcelId=${parcel.id}`)} className="px-4 py-2 bg-[#1a3a5c] dark:bg-blue-600 text-white text-sm font-medium rounded-lg hover:opacity-90">
              Run Verification
            </button>
            <button onClick={() => navigate("/applications/new")} className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">
              New Application
            </button>
          </div>
        </div>

        {/* Key facts */}
        <div className="grid grid-cols-4 md:grid-cols-6 gap-3 mt-4">
          {[
            { label: "Survey No.", value: parcel.surveyNumber },
            { label: "Subdivision", value: parcel.subdivision },
            { label: "Area", value: `${parcel.area} ${parcel.areaUnit}` },
            { label: "Land Use", value: parcel.landUse },
            { label: "Reg. No.", value: parcel.registrationNumber },
            { label: "Aadhaar (masked)", value: parcel.ownerAadhaarMasked },
          ].map((item) => (
            <div key={item.label} className="bg-gray-50 dark:bg-gray-800 rounded p-2">
              <p className="text-xs text-gray-500 dark:text-gray-400">{item.label}</p>
              <p className="text-xs font-mono font-semibold text-gray-900 dark:text-white truncate">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700 flex gap-0">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab.key
                ? "border-[#1a3a5c] dark:border-blue-400 text-[#1a3a5c] dark:text-blue-400"
                : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
            }`}
          >
            <tab.icon className="w-3.5 h-3.5" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "overview" && (
        <div className="grid md:grid-cols-3 gap-4">
          <DataHealthScore score={parcel.dataHealthScore} categories={DATA_CATEGORIES} />
          <div className="md:col-span-2">
            {verification ? (
              <RiskScoreGauge riskScore={verification.riskScore} />
            ) : (
              <SectionCard title="Risk Score">
                <div className="flex items-center gap-4">
                  <div className="text-4xl font-bold font-mono text-amber-600">{parcel.riskScore}</div>
                  <div>
                    <RiskBadge level={parcel.riskLevel} />
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Run full verification to see detailed breakdown</p>
                  </div>
                </div>
              </SectionCard>
            )}
          </div>
        </div>
      )}

      {activeTab === "ownership" && (
        <SectionCard title="Ownership History" subtitle={`${ownership.length} records`}>
          <div className="space-y-3">
            {ownership.map((o) => (
              <div key={o.id} className={`border rounded-lg p-4 ${o.isCurrent ? "border-emerald-300 dark:border-emerald-700 bg-emerald-50/50 dark:bg-emerald-900/5" : "border-gray-200 dark:border-gray-700"}`}>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{o.ownerName}</p>
                      {o.isCurrent && <span className="text-xs bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 px-1.5 py-0.5 rounded font-mono">CURRENT</span>}
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      {o.fromDate} {o.toDate ? `→ ${o.toDate}` : "→ Present"} · {o.transactionType.replace("_", " ")}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-gray-500">{o.documentRef}</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Registered by: {o.registeredBy}</p>
              </div>
            ))}
            {ownership.length === 0 && <EmptyState title="No ownership history available" />}
          </div>
        </SectionCard>
      )}

      {activeTab === "documents" && (
        <SectionCard title="Documents" action={<button onClick={() => navigate("/documents")} className="text-xs text-blue-600 dark:text-blue-400 hover:underline">Upload new</button>}>
          <div className="space-y-2">
            {["Sale Deed", "Patta Certificate", "Encumbrance Certificate", "Chitta", "Adangal"].map((doc, i) => (
              <div key={doc} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{doc}</span>
                </div>
                {i < 3 ? (
                  <span className="text-xs bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 px-2 py-0.5 rounded font-mono">Available</span>
                ) : (
                  <span className="text-xs bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400 px-2 py-0.5 rounded font-mono">Missing</span>
                )}
              </div>
            ))}
          </div>
        </SectionCard>
      )}

      {activeTab === "verification" && (
        <div className="space-y-4">
          {verification ? (
            <>
              <RiskScoreGauge riskScore={verification.riskScore} />
              <SectionCard title="Verification Checks">
                <div className="space-y-2">
                  {verification.checks.map((check) => (
                    <div key={check.id} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
                      <span className="text-sm text-gray-700 dark:text-gray-300">{check.label}</span>
                      <div className="flex items-center gap-2">
                        {check.detail && <span className="text-xs text-gray-400 hidden md:block max-w-xs truncate">{check.detail}</span>}
                        <span className={`text-xs font-mono font-semibold ${check.status === "MATCH" ? "text-emerald-600" : check.status === "MISMATCH" ? "text-red-600" : "text-gray-400"}`}>
                          {check.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </SectionCard>
              {verification.mismatches.length > 0 && (
                <SectionCard title="Mismatches Detected">
                  <div className="space-y-3">
                    {verification.mismatches.map((m) => <MismatchCard key={m.id} mismatch={m} />)}
                  </div>
                </SectionCard>
              )}
            </>
          ) : (
            <EmptyState icon={Shield} title="No verification data" description="Run a full verification to see detailed results." action={<button onClick={() => navigate(`/verify?parcelId=${parcel.id}`)} className="px-4 py-2 bg-[#1a3a5c] dark:bg-blue-600 text-white text-sm rounded-lg">Run Verification</button>} />
          )}
        </div>
      )}

      {activeTab === "map" && (
        <SectionCard title="Parcel Location">
          <div className="bg-gray-100 dark:bg-gray-800 rounded-lg h-64 flex items-center justify-center">
            <div className="text-center">
              <Map className="w-10 h-10 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
              <p className="text-sm text-gray-500 dark:text-gray-400">GIS coordinates: {parcel.geoFeature.geometry.coordinates[0][0].join(", ")}</p>
              <button onClick={() => navigate("/gis")} className="mt-3 text-sm text-blue-600 dark:text-blue-400 hover:underline">Open in GIS Explorer</button>
            </div>
          </div>
        </SectionCard>
      )}
    </div>
  );
}
