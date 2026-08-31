import { useState, useRef } from "react";
import { Upload, File, X, CheckCircle, Loader2, ChevronRight } from "lucide-react";
import { processDocument } from "../../services/ocrService";
import { useToast } from "../../components/ui/Toast";
import type { OCRResult } from "../../services/ocrService";

type PipelineStep = "idle" | "uploaded" | "processing" | "ocr" | "extraction" | "verification" | "done";

const PIPELINE_STEPS: { key: PipelineStep; label: string }[] = [
  { key: "uploaded", label: "Uploaded" },
  { key: "processing", label: "Processing" },
  { key: "ocr", label: "OCR Scan" },
  { key: "extraction", label: "Field Extraction" },
  { key: "verification", label: "Verification" },
  { key: "done", label: "Complete" },
];

const stepIndex = (step: PipelineStep) => PIPELINE_STEPS.findIndex((s) => s.key === step);

export default function DocumentUpload() {
  const { showToast } = useToast();
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [category, setCategory] = useState("sale_deed");
  const [pipelineStep, setPipelineStep] = useState<PipelineStep>("idle");
  const [ocrResult, setOcrResult] = useState<OCRResult | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File) => {
    if (f.size > 10 * 1024 * 1024) {
      showToast({ type: "error", title: "File too large", message: "Maximum file size is 10 MB." });
      return;
    }
    if (!["application/pdf", "image/jpeg", "image/png"].includes(f.type)) {
      showToast({ type: "error", title: "Invalid file type", message: "Upload PDF, JPG, or PNG only." });
      return;
    }
    setFile(f);
    setPipelineStep("uploaded");
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  };

  const startProcessing = async () => {
    if (!file) return;
    const steps: PipelineStep[] = ["processing", "ocr", "extraction", "verification", "done"];
    for (const step of steps) {
      await new Promise((r) => setTimeout(r, 600));
      setPipelineStep(step);
    }
    const result = await processDocument(file);
    setOcrResult(result);
    showToast({ type: "success", title: "Document processed", message: `${result.fields.length} fields extracted with ${result.overallConfidence}% confidence.` });
  };

  const reset = () => { setFile(null); setPipelineStep("idle"); setOcrResult(null); };

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Upload Document</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Upload land records for OCR extraction and verification.</p>
      </div>

      {/* Category selector */}
      <div>
        <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Document Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="input-field max-w-xs">
          <option value="sale_deed">Sale Deed</option>
          <option value="patta">Patta Certificate</option>
          <option value="encumbrance_certificate">Encumbrance Certificate</option>
          <option value="chitta">Chitta</option>
          <option value="adangal">Adangal</option>
          <option value="id_proof">ID Proof</option>
        </select>
      </div>

      {/* Drop zone */}
      {!file ? (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onClick={() => inputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-12 flex flex-col items-center justify-center cursor-pointer transition-colors ${
            dragging
              ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
              : "border-gray-300 dark:border-gray-600 hover:border-blue-400 dark:hover:border-blue-600 hover:bg-gray-50 dark:hover:bg-gray-800"
          }`}
        >
          <Upload className="w-10 h-10 text-gray-400 dark:text-gray-500 mb-3" />
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Drop file here or click to browse</p>
          <p className="text-xs text-gray-400 dark:text-gray-500">PDF, JPG, PNG — max 10 MB</p>
          <input ref={inputRef} type="file" className="hidden" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => { if (e.target.files?.[0]) handleFile(e.target.files[0]); }} />
        </div>
      ) : (
        <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-xl p-5">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                <File className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">{file.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{(file.size / 1024).toFixed(1)} KB</p>
              </div>
            </div>
            {pipelineStep === "idle" || pipelineStep === "uploaded" ? (
              <button onClick={reset} className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800">
                <X className="w-4 h-4 text-gray-400" />
              </button>
            ) : null}
          </div>

          {/* Pipeline */}
          {pipelineStep !== "uploaded" && (
            <div className="mb-4">
              <div className="flex items-center gap-1">
                {PIPELINE_STEPS.map((step, i) => {
                  const current = stepIndex(pipelineStep);
                  const isDone = i < current;
                  const isActive = i === current;
                  return (
                    <div key={step.key} className="flex items-center">
                      <div className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-mono ${isDone ? "text-emerald-600 dark:text-emerald-400" : isActive ? "text-blue-600 dark:text-blue-400" : "text-gray-400"}`}>
                        {isDone ? <CheckCircle className="w-3 h-3" /> : isActive ? <Loader2 className="w-3 h-3 animate-spin" /> : <span className="w-3 h-3 rounded-full border border-gray-300 dark:border-gray-600 inline-block" />}
                        <span className="hidden sm:inline">{step.label}</span>
                      </div>
                      {i < PIPELINE_STEPS.length - 1 && <ChevronRight className="w-3 h-3 text-gray-300 dark:text-gray-600" />}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {pipelineStep === "uploaded" && (
            <button onClick={startProcessing} className="w-full bg-[#1a3a5c] dark:bg-blue-600 text-white py-2.5 rounded-lg text-sm font-semibold hover:opacity-90">
              Process Document
            </button>
          )}
        </div>
      )}

      {/* OCR Results */}
      {ocrResult && (
        <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Extracted Fields</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">{ocrResult.documentType} · {ocrResult.fields.length} fields · {ocrResult.overallConfidence}% confidence</p>
            </div>
            <span className="text-xs bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 px-2 py-1 rounded font-mono">OCR Complete</span>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {ocrResult.fields.map((field) => {
              const confColor = field.confidence === "HIGH" ? "text-emerald-600" : field.confidence === "MEDIUM" ? "text-amber-600" : "text-red-600";
              return (
                <div key={field.key} className="border border-gray-200 dark:border-gray-700 rounded-lg p-3">
                  <div className="flex justify-between mb-1">
                    <span className="text-xs text-gray-500 dark:text-gray-400">{field.label}</span>
                    <span className={`text-xs font-mono ${confColor}`}>{field.confidence} {field.confidenceScore}%</span>
                  </div>
                  <p className={`text-sm font-mono font-semibold ${!field.matchesRecord && field.recordValue !== undefined ? "text-red-700 dark:text-red-400" : "text-gray-900 dark:text-white"}`}>
                    {field.extractedValue}
                  </p>
                  {field.recordValue !== undefined && !field.matchesRecord && (
                    <p className="text-xs text-red-500 mt-0.5">✗ Record: {field.recordValue}</p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex gap-2 mt-4">
            <button onClick={() => window.location.href = "/verify"} className="flex-1 bg-[#1a3a5c] dark:bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:opacity-90">
              Run Verification
            </button>
            <button onClick={reset} className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg text-sm hover:bg-gray-50 dark:hover:bg-gray-800">
              Upload Another
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
