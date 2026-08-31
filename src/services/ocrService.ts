import type { OCRField } from "../types";

export interface OCRResult {
  fields: OCRField[];
  overallConfidence: number;
  documentType: string;
  processingTimeMs: number;
}

const DEMO_SALE_DEED_FIELDS: OCRField[] = [
  {
    key: "owner_name",
    label: "Owner / Purchaser Name",
    extractedValue: "Ravi Kumar",
    confidence: "HIGH",
    confidenceScore: 96,
    matchesRecord: true,
    recordValue: "Ravi Kumar",
  },
  {
    key: "survey_number",
    label: "Survey Number",
    extractedValue: "124/2",
    confidence: "HIGH",
    confidenceScore: 98,
    matchesRecord: true,
    recordValue: "124/2",
  },
  {
    key: "area",
    label: "Land Area",
    extractedValue: "2.20 acres",
    confidence: "MEDIUM",
    confidenceScore: 78,
    matchesRecord: false,
    recordValue: "2.50 acres",
  },
  {
    key: "registration_number",
    label: "Registration Number",
    extractedValue: "TN/123/2024",
    confidence: "HIGH",
    confidenceScore: 94,
    matchesRecord: true,
    recordValue: "TN/REG/2019/04821",
  },
  {
    key: "date_of_registration",
    label: "Date of Registration",
    extractedValue: "15-03-2019",
    confidence: "HIGH",
    confidenceScore: 97,
    matchesRecord: true,
    recordValue: "2019-03-15",
  },
  {
    key: "seller_name",
    label: "Seller Name",
    extractedValue: "Subramaniam Pillai",
    confidence: "HIGH",
    confidenceScore: 91,
    matchesRecord: true,
    recordValue: "Subramaniam Pillai",
  },
  {
    key: "consideration",
    label: "Sale Consideration",
    extractedValue: "₹ 52,00,000",
    confidence: "MEDIUM",
    confidenceScore: 82,
  },
  {
    key: "village",
    label: "Village",
    extractedValue: "Perambur",
    confidence: "HIGH",
    confidenceScore: 99,
    matchesRecord: true,
    recordValue: "Perambur",
  },
];

export async function processDocument(file: File): Promise<OCRResult> {
  // Simulate OCR processing delay
  await new Promise((resolve) => setTimeout(resolve, 2500));

  return {
    fields: DEMO_SALE_DEED_FIELDS,
    overallConfidence: 89,
    documentType: "Sale Deed",
    processingTimeMs: 2500,
  };
}

export async function processDocumentById(documentId: string): Promise<OCRResult> {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return {
    fields: DEMO_SALE_DEED_FIELDS,
    overallConfidence: 89,
    documentType: "Sale Deed",
    processingTimeMs: 1500,
  };
}
