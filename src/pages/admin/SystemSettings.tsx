import { useState } from "react";
import { Save } from "lucide-react";
import { SectionCard } from "../../components/ui/Card";
import { useToast } from "../../components/ui/Toast";

const VERIFICATION_RULES = [
  { id: "area_tolerance", label: "Area Mismatch Tolerance (%)", value: 5, min: 1, max: 20 },
  { id: "name_similarity", label: "Name Similarity Threshold (%)", value: 85, min: 50, max: 100 },
  { id: "date_window", label: "Registration Date Window (days)", value: 30, min: 1, max: 365 },
];

const RISK_WEIGHTS = [
  { id: "area_mismatch", label: "Area Mismatch Weight", value: 20 },
  { id: "owner_inconsistency", label: "Owner Inconsistency Weight", value: 15 },
  { id: "suspicious_transfer", label: "Suspicious Transfer Weight", value: 30 },
  { id: "doc_anomaly", label: "Document Anomaly Weight", value: 7 },
  { id: "recent_change", label: "Recent Change Weight", value: 10 },
];

const REQUIRED_DOCS = ["Sale Deed", "Patta Certificate", "Encumbrance Certificate", "Chitta", "Adangal"];

export default function SystemSettings() {
  const { showToast } = useToast();
  const [rules, setRules] = useState(VERIFICATION_RULES);
  const [weights, setWeights] = useState(RISK_WEIGHTS);
  const [docs, setDocs] = useState(REQUIRED_DOCS);

  const save = () => {
    showToast({ type: "success", title: "Settings saved", message: "Verification rules and scoring weights have been updated." });
  };

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">System Settings</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Configure verification rules, risk scoring, and document requirements</p>
        </div>
        <button onClick={save} className="flex items-center gap-2 bg-[#1a3a5c] dark:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90">
          <Save className="w-4 h-4" /> Save Changes
        </button>
      </div>

      <SectionCard title="Verification Rules" subtitle="Thresholds for automated field comparison">
        <div className="space-y-4">
          {rules.map((rule, i) => (
            <div key={rule.id}>
              <div className="flex items-center justify-between mb-1">
                <label className="text-sm text-gray-700 dark:text-gray-300">{rule.label}</label>
                <span className="text-sm font-mono font-bold text-[#1a3a5c] dark:text-blue-400">{rules[i].value}</span>
              </div>
              <input
                type="range"
                min={rule.min}
                max={rule.max}
                value={rules[i].value}
                onChange={(e) => setRules((prev) => prev.map((r, j) => j === i ? { ...r, value: Number(e.target.value) } : r))}
                className="w-full accent-[#1a3a5c]"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-0.5">
                <span>{rule.min}</span>
                <span>{rule.max}</span>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Risk Score Weights" subtitle="Points contributed by each risk factor (total cap: 100)">
        <div className="space-y-4">
          {weights.map((w, i) => (
            <div key={w.id}>
              <div className="flex items-center justify-between mb-1">
                <label className="text-sm text-gray-700 dark:text-gray-300">{w.label}</label>
                <span className="text-sm font-mono font-bold text-red-600 dark:text-red-400">+{weights[i].value}</span>
              </div>
              <input
                type="range"
                min={0}
                max={50}
                value={weights[i].value}
                onChange={(e) => setWeights((prev) => prev.map((ww, j) => j === i ? { ...ww, value: Number(e.target.value) } : ww))}
                className="w-full accent-red-500"
              />
            </div>
          ))}
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            Total weights sum: <span className="font-mono font-bold">{weights.reduce((a, b) => a + b.value, 0)}</span> / 100
          </p>
        </div>
      </SectionCard>

      <SectionCard title="Required Documents" subtitle="Documents required for complete verification">
        <div className="space-y-2">
          {docs.map((doc) => (
            <div key={doc} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="text-sm text-gray-700 dark:text-gray-300">{doc}</span>
              </label>
              <button onClick={() => setDocs((d) => d.filter((dd) => dd !== doc))} className="text-xs text-red-500 hover:underline">Remove</button>
            </div>
          ))}
          <button
            onClick={() => { const name = prompt("Document name:"); if (name) setDocs((d) => [...d, name]); }}
            className="w-full py-2 border border-dashed border-gray-300 dark:border-gray-600 text-sm text-gray-500 dark:text-gray-400 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            + Add Document Type
          </button>
        </div>
      </SectionCard>
    </div>
  );
}
