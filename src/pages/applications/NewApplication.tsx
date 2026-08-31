import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle, ChevronRight } from "lucide-react";
import { DEMO_PARCELS } from "../../data/demo";
import { useToast } from "../../components/ui/Toast";

type Step = 1 | 2 | 3 | 4;

export default function NewApplication() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState({ type: "mutation", parcelId: "TN-001-124-2", purpose: "", remarks: "" });
  const [submitting, setSubmitting] = useState(false);
  const [appId, setAppId] = useState("");

  const update = (field: string, val: string) => setForm((f) => ({ ...f, [field]: val }));

  const submit = async () => {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    const newId = `APP-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    setAppId(newId);
    setStep(4);
    setSubmitting(false);
    showToast({ type: "success", title: "Application submitted", message: `Application ${newId} has been submitted successfully.` });
  };

  if (step === 4) {
    return (
      <div className="p-6 max-w-lg mx-auto text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Application Submitted</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Your application has been received and will be reviewed within 5 working days.</p>
        <p className="text-sm font-mono font-bold text-blue-600 dark:text-blue-400 mb-6">{appId}</p>
        <div className="flex gap-3 justify-center">
          <button onClick={() => navigate("/applications")} className="bg-[#1a3a5c] dark:bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:opacity-90">
            View Applications
          </button>
          <button onClick={() => navigate("/track")} className="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-6 py-2 rounded-lg text-sm hover:bg-gray-50 dark:hover:bg-gray-800">
            Track Status
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-xl font-bold text-gray-900 dark:text-white mb-1">New Application</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Step {step} of 3</p>

      {/* Progress */}
      <div className="flex items-center gap-1 mb-6">
        {["Application Type", "Parcel Details", "Review & Submit"].map((label, i) => (
          <div key={label} className="flex items-center">
            <div className={`flex items-center gap-1.5 text-xs font-medium ${step > i + 1 ? "text-emerald-600" : step === i + 1 ? "text-blue-600 dark:text-blue-400" : "text-gray-400"}`}>
              <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${step > i + 1 ? "bg-emerald-500 text-white" : step === i + 1 ? "bg-blue-600 text-white" : "bg-gray-200 dark:bg-gray-700 text-gray-500"}`}>
                {step > i + 1 ? "✓" : i + 1}
              </div>
              <span className="hidden sm:inline">{label}</span>
            </div>
            {i < 2 && <ChevronRight className="w-4 h-4 text-gray-300 mx-1" />}
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-xl p-6">
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">Application Type</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: "mutation", label: "Mutation", desc: "Transfer of ownership" },
                { value: "registration", label: "Registration", desc: "New property registration" },
                { value: "encumbrance_check", label: "Encumbrance Check", desc: "Verify mortgage status" },
                { value: "correction", label: "Correction", desc: "Correct record errors" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => update("type", opt.value)}
                  className={`p-4 text-left border rounded-lg transition-colors ${form.type === opt.value ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20" : "border-gray-200 dark:border-gray-700 hover:border-gray-400"}`}
                >
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{opt.label}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{opt.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">Parcel Details</h2>
            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Select Parcel</label>
              <select value={form.parcelId} onChange={(e) => update("parcelId", e.target.value)} className="input-field">
                {DEMO_PARCELS.map((p) => (
                  <option key={p.id} value={p.id}>{p.id} — {p.ownerName} ({p.village})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Purpose / Reason</label>
              <textarea
                value={form.purpose}
                onChange={(e) => update("purpose", e.target.value)}
                className="input-field min-h-[80px] resize-none"
                placeholder="Describe the reason for this application..."
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Additional Remarks</label>
              <textarea
                value={form.remarks}
                onChange={(e) => update("remarks", e.target.value)}
                className="input-field min-h-[60px] resize-none"
                placeholder="Any additional information..."
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">Review & Submit</h2>
            <div className="space-y-2">
              {[
                { label: "Application Type", value: form.type.replace(/_/g, " ") },
                { label: "Parcel ID", value: form.parcelId },
                { label: "Purpose", value: form.purpose || "—" },
              ].map((item) => (
                <div key={item.label} className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                  <span className="text-sm text-gray-500 dark:text-gray-400">{item.label}</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white capitalize">{item.value}</span>
                </div>
              ))}
            </div>
            <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800 rounded-lg p-3">
              <p className="text-xs text-amber-700 dark:text-amber-400">By submitting, you declare that the information provided is accurate to the best of your knowledge. False declarations may result in legal action.</p>
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-between mt-4">
        <button
          onClick={() => setStep((s) => Math.max(1, s - 1) as Step)}
          disabled={step === 1}
          className="px-5 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-40"
        >
          Back
        </button>
        {step < 3 ? (
          <button
            onClick={() => setStep((s) => (s + 1) as Step)}
            className="px-5 py-2 bg-[#1a3a5c] dark:bg-blue-600 text-white text-sm rounded-lg font-medium hover:opacity-90"
          >
            Continue
          </button>
        ) : (
          <button
            onClick={submit}
            disabled={submitting}
            className="px-5 py-2 bg-emerald-600 text-white text-sm rounded-lg font-medium hover:opacity-90 disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Submit Application"}
          </button>
        )}
      </div>
    </div>
  );
}
