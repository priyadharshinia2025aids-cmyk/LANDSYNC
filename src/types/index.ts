export type Role = "citizen" | "officer" | "admin" | "superadmin";

export type ParcelStatus =
  | "verified"
  | "pending"
  | "flagged"
  | "mismatch"
  | "encumbrance"
  | "transferred";

export type RiskLevel = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export type ApplicationStatus =
  | "submitted"
  | "under_review"
  | "approved"
  | "rejected"
  | "correction_requested"
  | "on_hold";

export type DocumentType =
  | "sale_deed"
  | "encumbrance_certificate"
  | "patta"
  | "chitta"
  | "adangal"
  | "id_proof"
  | "other";

export type MismatchSeverity = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  role: Role;
  avatar?: string;
  district?: string;
  state?: string;
  createdAt: string;
  lastLogin?: string;
  isActive: boolean;
}

export interface GeoFeature {
  type: "Feature";
  geometry: {
    type: "Polygon";
    coordinates: number[][][];
  };
  properties: {
    parcelId: string;
    status: ParcelStatus;
  };
}

export interface Parcel {
  id: string;
  surveyNumber: string;
  subdivision: string;
  village: string;
  taluk: string;
  district: string;
  state: string;
  area: number;
  areaUnit: string;
  landUse: string;
  ownerName: string;
  ownerAadhaarMasked: string;
  status: ParcelStatus;
  riskScore: number;
  riskLevel: RiskLevel;
  dataHealthScore: number;
  lastVerified: string;
  registrationNumber: string;
  geoFeature: GeoFeature;
}

export interface OwnershipRecord {
  id: string;
  parcelId: string;
  ownerName: string;
  fromDate: string;
  toDate?: string;
  transactionType: "purchase" | "inheritance" | "gift" | "court_order";
  documentRef: string;
  registeredBy: string;
  isCurrent: boolean;
}

export interface Document {
  id: string;
  parcelId?: string;
  applicationId?: string;
  type: DocumentType;
  fileName: string;
  fileSize: number;
  mimeType: string;
  uploadedAt: string;
  uploadedBy: string;
  status: "uploaded" | "processing" | "ocr_done" | "verified" | "rejected";
  ocrConfidence?: number;
  extractedFields?: OCRField[];
}

export interface OCRField {
  key: string;
  label: string;
  extractedValue: string;
  correctedValue?: string;
  confidence: "HIGH" | "MEDIUM" | "LOW";
  confidenceScore: number;
  matchesRecord?: boolean;
  recordValue?: string;
}

export interface Mismatch {
  id: string;
  field: string;
  documentValue: string;
  recordValue: string;
  severity: MismatchSeverity;
  explanation: string;
  autoDetected: boolean;
}

export interface RiskFactor {
  label: string;
  score: number;
  description: string;
}

export interface RiskScore {
  total: number;
  level: RiskLevel;
  factors: RiskFactor[];
  lastComputed: string;
}

export interface VerificationResult {
  parcelId: string;
  checks: VerificationCheck[];
  mismatches: Mismatch[];
  riskScore: RiskScore;
  documentCompleteness: DocumentCompleteness;
  verifiedAt: string;
  verifiedBy?: string;
}

export interface VerificationCheck {
  id: string;
  label: string;
  status: "MATCH" | "MISMATCH" | "NOT_AVAILABLE" | "PENDING";
  detail?: string;
}

export interface DocumentCompleteness {
  required: string[];
  available: string[];
  missing: string[];
  percentage: number;
}

export interface Application {
  id: string;
  type: "registration" | "mutation" | "encumbrance_check" | "correction";
  parcelId: string;
  applicantId: string;
  applicantName: string;
  status: ApplicationStatus;
  submittedAt: string;
  updatedAt: string;
  assignedOfficerId?: string;
  documents: string[];
  remarks?: string;
  timeline: TimelineEvent[];
}

export interface TimelineEvent {
  id: string;
  timestamp: string;
  actor: string;
  actorRole: Role;
  action: string;
  detail?: string;
  status?: ApplicationStatus;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  read: boolean;
  createdAt: string;
  link?: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  userRole: Role;
  action: string;
  resource: string;
  resourceId: string;
  ipAddress: string;
  detail?: string;
}

export interface DataSource {
  id: string;
  name: string;
  description: string;
  lastSync: string;
  status: "connected" | "error" | "syncing" | "stale";
  recordCount: number;
  freshnessScore: number;
}

export interface DashboardStats {
  totalParcels: number;
  verifiedParcels: number;
  pendingApplications: number;
  highRiskParcels: number;
  resolvedToday: number;
  mismatches: number;
}
