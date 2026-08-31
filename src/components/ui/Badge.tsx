import type { ParcelStatus, RiskLevel } from "../../types";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function Badge({ children, className = "" }: BadgeProps) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium font-mono ${className}`}>
      {children}
    </span>
  );
}

const STATUS_STYLES: Record<ParcelStatus, string> = {
  verified: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
  pending: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  flagged: "bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300",
  mismatch: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
  encumbrance: "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300",
  transferred: "bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300",
};

const STATUS_LABELS: Record<ParcelStatus, string> = {
  verified: "Verified",
  pending: "Pending",
  flagged: "Flagged",
  mismatch: "Mismatch",
  encumbrance: "Encumbrance",
  transferred: "Transferred",
};

export function StatusBadge({ status }: { status: ParcelStatus }) {
  return (
    <Badge className={STATUS_STYLES[status]}>
      {STATUS_LABELS[status]}
    </Badge>
  );
}

const RISK_STYLES: Record<RiskLevel, string> = {
  LOW: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
  MEDIUM: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  HIGH: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
  CRITICAL: "bg-red-900 text-red-100 dark:bg-red-800 dark:text-red-100",
};

export function RiskBadge({ level }: { level: RiskLevel }) {
  return (
    <Badge className={RISK_STYLES[level]}>
      {level} RISK
    </Badge>
  );
}

export function VerificationBadge({ status }: { status: "MATCH" | "MISMATCH" | "NOT_AVAILABLE" | "PENDING" }) {
  const styles = {
    MATCH: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
    MISMATCH: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
    NOT_AVAILABLE: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
    PENDING: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  };
  return <Badge className={styles[status]}>{status.replace("_", " ")}</Badge>;
}

export function DataFreshnessBadge({ score }: { score: number }) {
  const style =
    score >= 90
      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
      : score >= 70
      ? "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300"
      : "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300";
  return <Badge className={style}>{score}% Fresh</Badge>;
}

export default Badge;
