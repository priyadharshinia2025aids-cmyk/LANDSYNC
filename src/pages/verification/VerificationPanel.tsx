import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Shield, CheckCircle, XCircle, AlertCircle, Loader2 } from "lucide-react";
import { runVerification } from "../../services/verificationService";
import { getParcelById } from "../../services/parcelService";
import { DEMO_PARCELS } from "../../data/demo";
import { RiskScoreGauge } from "../../components/ui/RiskScoreGauge";
import { MismatchCard } from "../../components/ui/MismatchCard";
import { VerificationBadge } from "../../components/ui/Badge";
import { SectionCard } from "../../components/ui/Card";
import type { VerificationResult } from "../../types";

export default function VerificationPanel() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [selectedParcelId, setSelectedParcelId] = useState(searchParams.get("parcelId") ?? "TN-001-124-2");
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);

  const runCheck = async () => {
    setRunning(true);
    setResult(null);
    await new Promise((r) => setTimeout(r, 1500));
    const res = runVerification(selectedParcelId);
    setResult(res);
    setRunning(false);
  };

  const parcel = getParcelById(selectedParcelId);

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Verification Panel</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Run automated cross-source verification on a land parcel</p>
      </div>

      {/* Parcel selector */}
      <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg p-4">
        <div className="flex gap-3 items-end">
          <div className="flex-1">
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Select Parcel</label>
            <select
              value={selectedParcelId}
              onChange={(e) => { setSelectedParcelId(e.target.value); setResult(null); }}
              className="input-field"
            >
              {DEMO_PARCELS.map((p) => (
                <option key={p.id} value={p.id}>{p.id} — {p.ownerName} ({p.village})</option>
              ))}
            </select>
          </div>
          <button
            onClick={runCheck}
            disabled={running}
            className="flex items-center gap-2 bg-[#1a3a5c] dark:bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:opacity-90 disabled:opacity-60"
          >
            {running ? <Loader2 className="w-4 h-4 animate-spin" /> : <Shield className="w-4 h-4" />}
            {running ? "Verifying..." : "Run Verification"}
          </button>
        </div>

        {parcel && (
          <div className="mt-3 flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
            <span>Survey: <span className="font-mono font-semibold text-gray-900 dark:text-white">{parcel.surveyNumber}</span></span>
            <span>Owner: <span className="font-semibold text-gray-900 dark:text-white">{parcel.ownerName}</span></span>
            <span>District: <span className="font-semibold text-gray-900 dark:text-white">{parcel.district}</span></span>
          </div>
        )}
      </div>

      {running && (
        <div className="flex flex-col items-center py-12 gap-3">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
          <p className="text-sm text-gray-600 dark:text-gray-400">Cross-checking 6 data sources...</p>
          <p className="text-xs text-gray-400 dark:text-gray-500 font-mono">TNREGINET → Patta/Chitta → DILRMP → CERSAI → GIS → Courts</p>
        </div>
      )}

      {result && !running && (
        <div className="space-y-4">
          {/* Summary */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-800 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold font-mono text-emerald-700 dark:text-emerald-400">
                {result.checks.filter((c) => c.status === "MATCH").length}
              </div>
              <p className="text-xs text-emerald-600 dark:text-emerald-500 mt-1">Checks Passed</p>
            </div>
            <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold font-mono text-red-700 dark:text-red-400">
                {result.mismatches.length}
              </div>
              <p className="text-xs text-red-600 dark:text-red-500 mt-1">Mismatches</p>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold font-mono text-blue-700 dark:text-blue-400">
                {result.documentCompleteness.percentage}%
              </div>
              <p className="text-xs text-blue-600 dark:text-blue-500 mt-1">Doc Completeness</p>
            </div>
          </div>

          {/* Risk score */}
          <RiskScoreGauge riskScore={result.riskScore} />

          {/* Checks */}
          <SectionCard title="Verification Checks" subtitle="10 automated checks across connected data sources">
            <div className="divide-y divide-gray-100 dark:divide-gray-700">
              {result.checks.map((check) => (
                <div key={check.id} className="flex items-center gap-3 py-3">
                  {check.status === "MATCH" ? (
                    <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  ) : check.status === "MISMATCH" ? (
                    <XCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <span className="text-sm text-gray-800 dark:text-gray-200">{check.label}</span>
                    {check.detail && <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{check.detail}</p>}
                  </div>
                  <VerificationBadge status={check.status} />
                </div>
              ))}
            </div>
          </SectionCard>

          {/* Mismatches */}
          {result.mismatches.length > 0 && (
            <SectionCard title="Mismatches Detected" subtitle={`${result.mismatches.length} discrepancies requiring officer review`}>
              <div className="space-y-3">
                {result.mismatches.map((m) => <MismatchCard key={m.id} mismatch={m} />)}
              </div>
            </SectionCard>
          )}

          {/* Document completeness */}
          <SectionCard title="Document Completeness">
            <div className="grid sm:grid-cols-2 gap-2">
              {result.documentCompleteness.required.map((doc) => {
                const available = result.documentCompleteness.available.includes(doc);
                return (
                  <div key={doc} className="flex items-center gap-2 p-2 rounded bg-gray-50 dark:bg-gray-800">
                    {available ? (
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                    )}
                    <span className="text-sm text-gray-700 dark:text-gray-300">{doc}</span>
                  </div>
                );
              })}
            </div>
          </SectionCard>

          <div className="flex gap-3">
            <button onClick={() => navigate(`/parcels/${selectedParcelId}`)} className="px-5 py-2 bg-[#1a3a5c] dark:bg-blue-600 text-white text-sm rounded-lg font-medium hover:opacity-90">
              View Parcel Profile
            </button>
            <button onClick={() => navigate(`/applications/new`)} className="px-5 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">
              Create Application
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
