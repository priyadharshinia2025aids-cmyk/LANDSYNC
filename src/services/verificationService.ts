import type { VerificationResult, OCRField, Parcel } from "../types";
import { DEMO_VERIFICATION } from "../data/demo";

export function runVerification(parcelId: string): VerificationResult {
  // In a real system, this would call external APIs and compare records
  // For demo, return the pre-configured verification result for TN-001-124-2
  if (parcelId === "TN-001-124-2") {
    return { ...DEMO_VERIFICATION, verifiedAt: new Date().toISOString() };
  }

  // Generic low-risk result for other parcels
  return {
    parcelId,
    checks: [
      { id: "c1", label: "Owner Name Match", status: "MATCH" },
      { id: "c2", label: "Survey Number Match", status: "MATCH" },
      { id: "c3", label: "Area Match", status: "MATCH" },
      { id: "c4", label: "Land Use Match", status: "MATCH" },
      { id: "c5", label: "Encumbrance Clear", status: "MATCH" },
      { id: "c6", label: "Mutation Consistency", status: "MATCH" },
      { id: "c7", label: "Boundary Consistency", status: "MATCH" },
      { id: "c8", label: "District Registry Cross-check", status: "MATCH" },
      { id: "c9", label: "Aadhaar Linkage", status: "MATCH" },
      { id: "c10", label: "Recent Transfer Flag", status: "NOT_AVAILABLE" },
    ],
    mismatches: [],
    riskScore: {
      total: 15,
      level: "LOW",
      factors: [
        { label: "Recent ownership change", score: 10, description: "Ownership transferred within 5 years" },
        { label: "Minor discrepancy", score: 5, description: "Small variation in address notation" },
      ],
      lastComputed: new Date().toISOString(),
    },
    documentCompleteness: {
      required: ["Sale Deed", "Patta", "Encumbrance Certificate", "Chitta", "Adangal"],
      available: ["Sale Deed", "Patta", "Encumbrance Certificate"],
      missing: ["Chitta", "Adangal"],
      percentage: 60,
    },
    verifiedAt: new Date().toISOString(),
  };
}

export function compareOCRWithRecord(fields: OCRField[], parcel: Parcel): { matched: number; mismatched: number; total: number } {
  const relevant = fields.filter((f) => f.recordValue !== undefined);
  const matched = relevant.filter((f) => f.matchesRecord).length;
  const mismatched = relevant.filter((f) => !f.matchesRecord).length;
  return { matched, mismatched, total: relevant.length };
}
