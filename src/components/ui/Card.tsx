import React from "react";
import type { LucideIcon } from "lucide-react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface DashboardCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  trend?: number;
  trendLabel?: string;
  iconColor?: string;
  iconBg?: string;
  onClick?: () => void;
}

export function DashboardCard({
  icon: Icon,
  label,
  value,
  trend,
  trendLabel,
  iconColor = "text-[var(--color-primary)]",
  iconBg = "bg-blue-50 dark:bg-blue-900/20",
  onClick,
}: DashboardCardProps) {
  return (
    <div
      onClick={onClick}
      className={`bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700/60 rounded-lg p-5 ${onClick ? "cursor-pointer hover:border-[var(--color-primary)] transition-colors" : ""}`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{label}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white font-mono">{value}</p>
          {trend !== undefined && (
            <div className="flex items-center gap-1 mt-1">
              {trend >= 0 ? (
                <TrendingUp className="w-3 h-3 text-emerald-500" />
              ) : (
                <TrendingDown className="w-3 h-3 text-red-500" />
              )}
              <span className={`text-xs ${trend >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>
                {trend >= 0 ? "+" : ""}{trend}% {trendLabel}
              </span>
            </div>
          )}
        </div>
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconBg}`}>
          <Icon className={`w-5 h-5 ${iconColor}`} />
        </div>
      </div>
    </div>
  );
}

interface SectionCardProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
  noPad?: boolean;
}

export function SectionCard({ title, subtitle, children, action, className = "", noPad }: SectionCardProps) {
  return (
    <div className={`bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700/60 rounded-lg ${className}`}>
      {(title || action) && (
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-700/60">
          <div>
            {title && <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{title}</h3>}
            {subtitle && <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{subtitle}</p>}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className={noPad ? "" : "p-5"}>{children}</div>
    </div>
  );
}

export default DashboardCard;
