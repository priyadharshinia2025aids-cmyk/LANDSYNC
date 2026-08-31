import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeft, CheckCircle, XCircle, AlertTriangle, FileText, RotateCcw, PauseCircle } from "lucide-react";
import { DEMO_APPLICATIONS, DEMO_PARCELS } from "../../data/demo";
import { DEMO_VERIFICATION } from "../../data/demo";
import { StatusBadge, RiskBadge } from "../../components/ui/Badge";
import { RiskScoreGauge } from "../../components/ui/RiskScoreGauge";
import { MismatchCard } from "../../components/ui/MismatchCard";
import { Timeline } from "../../components/ui/Timeline";
import { SectionCard } from "../../components/ui/Card";
import { Modal } from "../../components/ui/Modal";
import { useToast } from "../../components/ui/Toast";
import { EmptyState } from "../../components/ui/EmptyState";

export default function CaseReview() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [remarks, setRemarks] = useState("");
  const [confirmAction, setConfirmAction] = useState<string | null>(null);
  const [actionDone, setActionDone] = useState(false);

  const app = DEMO_APPLICATIONS.find((a) => a.id === id);
  const parcel = app ? DEMO_PARCELS.find((p) => p.id === app.parcelId) : null;
  const verification = parcel?.id === "TN-001-124-2" ? DEMO_VERIFICATION : null;

  if (!app) {
    return <div className="p-6"><EmptyState title="Case not found" description={`No case with ID: ${id}`} action={<button onClick={() => navigate("/officer/cases")} className="px-4 py-2 bg-[#1a3a5c] dark:bg-blue-600 text-white text-sm rounded-lg">Back to Cases</button>} /></div>;
  }

  const doAction = async (action: string) => {
    setConfirmAction(null);
    await new Promise((r) => setTimeout(r, 800));
    setActionDone(true);
    showToast({ type: action === "Approve" ? "success" : action === "Reject" ? "error" : "info", title: `Case ${action}d`, message: `Application ${app.id} has been ${action.toLowerCase()}d.` });
  };

  if (actionDone) {
    return (
      <div className="p-6 max-w-lg mx-auto text-center mt-16">
        <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Action Recorded</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">The applicant will be notified of your decision.</p>
        <button onClick={() => navigate("/officer/cases")} className="bg-[#1a3a5c] dark:bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:opacity-90">
          Back to Queue
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-4">
      <button onClick={() => navigate("/officer/cases")} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-200">
        <ChevronLeft className="w-4 h-4" /> Back to Queue
      </button>

      {/* Header */}
      <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg p-5">
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-sm text-blue-600 dark:text-blue-400">{app.id}</span>
              <StatusBadge status={app.status as never} />
              {parcel && <RiskBadge level={parcel.riskLevel} />}
            </div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white capitalize">{app.type.replace(/_/g, " ")}</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Applicant: {app.applicantName} · Parcel: <span className="font-mono">{app.parcelId}</span></p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Parcel info */}
        {parcel && (
          <SectionCard title="Parcel Information">
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "Survey No.", value: parcel.surveyNumber },
                { label: "Area (Record)", value: `${parcel.area} ${parcel.areaUnit}` },
                { label: "Land Use", value: parcel.landUse },
                { label: "Owner", value: parcel.ownerName },
                { label: "District", value: parcel.district },
                { label: "Health", value: `${parcel.dataHealthScore}%` },
              ].map((item) => (
                <div key={item.label} className="bg-gray-50 dark:bg-gray-800 rounded p-2">
                  <p className="text-xs text-gray-500 dark:text-gray-400">{item.label}</p>
                  <p className="text-xs font-mono font-semibold text-gray-900 dark:text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </SectionCard>
        )}

        {/* Timeline */}
        <SectionCard title="Case Timeline">
          <Timeline events={app.timeline} />
        </SectionCard>
      </div>

      {/* Verification results */}
      {verification && (
        <div className="space-y-4">
          <RiskScoreGauge riskScore={verification.riskScore} />
          {verification.mismatches.length > 0 && (
            <SectionCard title="Detected Mismatches">
              <div className="space-y-3">
                {verification.mismatches.map((m) => <MismatchCard key={m.id} mismatch={m} />)}
              </div>
            </SectionCard>
          )}
        </div>
      )}

      {/* Officer remarks */}
      <SectionCard title="Officer Remarks">
        <textarea
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
          placeholder="Enter your observations, findings, or instructions for the applicant..."
          className="input-field min-h-[100px] resize-none"
        />
      </SectionCard>

      {/* Action buttons */}
      <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg p-5">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Case Actions</h3>
        <div className="flex flex-wrap gap-3">
          <button onClick={() => setConfirmAction("Approve")} className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700">
            <CheckCircle className="w-4 h-4" /> Approve
          </button>
          <button onClick={() => setConfirmAction("Reject")} className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-700">
            <XCircle className="w-4 h-4" /> Reject
          </button>
          <button onClick={() => setConfirmAction("Request Correction")} className="flex items-center gap-2 bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-amber-700">
            <RotateCcw className="w-4 h-4" /> Request Correction
          </button>
          <button onClick={() => setConfirmAction("Request Additional Document")} className="flex items-center gap-2 border border-blue-500 text-blue-600 dark:text-blue-400 px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-50 dark:hover:bg-blue-900/20">
            <FileText className="w-4 h-4" /> Request Document
          </button>
          <button onClick={() => setConfirmAction("Forward")} className="flex items-center gap-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800">
            <AlertTriangle className="w-4 h-4" /> Forward to Senior
          </button>
          <button onClick={() => setConfirmAction("Hold")} className="flex items-center gap-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800">
            <PauseCircle className="w-4 h-4" /> Hold
          </button>
        </div>
      </div>

      {/* Confirmation modal */}
      <Modal open={!!confirmAction} onClose={() => setConfirmAction(null)} title={`Confirm: ${confirmAction}`}>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Are you sure you want to <strong>{confirmAction?.toLowerCase()}</strong> application <span className="font-mono">{app.id}</span>? This action will be logged in the audit trail.
        </p>
        {remarks && (
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3 mb-4">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Your remarks:</p>
            <p className="text-sm text-gray-700 dark:text-gray-300">{remarks}</p>
          </div>
        )}
        <div className="flex gap-3">
          <button onClick={() => doAction(confirmAction!)} className="flex-1 bg-[#1a3a5c] dark:bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:opacity-90">
            Confirm {confirmAction}
          </button>
          <button onClick={() => setConfirmAction(null)} className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg text-sm hover:bg-gray-50 dark:hover:bg-gray-800">
            Cancel
          </button>
        </div>
      </Modal>
    </div>
  );
}
