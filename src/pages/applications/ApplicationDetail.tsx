import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeft, FileText } from "lucide-react";
import { DEMO_APPLICATIONS } from "../../data/demo";
import { StatusBadge } from "../../components/ui/Badge";
import { Timeline } from "../../components/ui/Timeline";
import { SectionCard } from "../../components/ui/Card";
import { EmptyState } from "../../components/ui/EmptyState";

export default function ApplicationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const app = DEMO_APPLICATIONS.find((a) => a.id === id);

  if (!app) {
    return (
      <div className="p-6">
        <EmptyState title="Application not found" description={`No application with ID: ${id}`} action={<button onClick={() => navigate("/applications")} className="px-4 py-2 bg-[#1a3a5c] dark:bg-blue-600 text-white text-sm rounded-lg">Back to Applications</button>} />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-4">
      <button onClick={() => navigate("/applications")} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-200">
        <ChevronLeft className="w-4 h-4" /> Back to Applications
      </button>

      {/* Header */}
      <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg p-5">
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <p className="text-xs font-mono text-blue-600 dark:text-blue-400 mb-1">{app.id}</p>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white capitalize">{app.type.replace(/_/g, " ")}</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Applicant: {app.applicantName} · Parcel: <span className="font-mono">{app.parcelId}</span></p>
          </div>
          <div className="flex items-center gap-3">
            <StatusBadge status={app.status as never} />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mt-4">
          {[
            { label: "Submitted", value: new Date(app.submittedAt).toLocaleDateString("en-IN") },
            { label: "Last Updated", value: new Date(app.updatedAt).toLocaleDateString("en-IN") },
            { label: "Application Type", value: app.type.replace(/_/g, " ") },
          ].map((item) => (
            <div key={item.label} className="bg-gray-50 dark:bg-gray-800 rounded p-3">
              <p className="text-xs text-gray-500 dark:text-gray-400">{item.label}</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white capitalize">{item.value}</p>
            </div>
          ))}
        </div>

        {app.remarks && (
          <div className="mt-4 bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800 rounded-lg p-3">
            <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 mb-1">Officer Remarks</p>
            <p className="text-sm text-amber-800 dark:text-amber-300">{app.remarks}</p>
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Timeline */}
        <SectionCard title="Application Timeline">
          <Timeline events={app.timeline} />
        </SectionCard>

        {/* Documents */}
        <SectionCard title="Attached Documents">
          {app.documents.length === 0 ? (
            <EmptyState icon={FileText} title="No documents attached" />
          ) : (
            <div className="space-y-2">
              {app.documents.map((docId) => (
                <div key={docId} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <FileText className="w-4 h-4 text-blue-500" />
                  <span className="text-sm font-mono text-gray-700 dark:text-gray-300">{docId}</span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-4">
            <button
              onClick={() => navigate("/documents")}
              className="w-full py-2 border border-dashed border-gray-300 dark:border-gray-600 text-sm text-gray-500 dark:text-gray-400 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              + Upload Additional Document
            </button>
          </div>
        </SectionCard>
      </div>

      <div className="flex gap-3">
        <button onClick={() => navigate(`/parcels/${app.parcelId}`)} className="px-5 py-2 bg-[#1a3a5c] dark:bg-blue-600 text-white text-sm rounded-lg font-medium hover:opacity-90">
          View Parcel
        </button>
        <button onClick={() => navigate(`/verify?parcelId=${app.parcelId}`)} className="px-5 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">
          Run Verification
        </button>
      </div>
    </div>
  );
}
