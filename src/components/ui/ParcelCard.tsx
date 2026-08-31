import { MapPin, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { Parcel } from "../../types";
import { StatusBadge, RiskBadge } from "./Badge";

export function ParcelCard({ parcel }: { parcel: Parcel }) {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/parcels/${parcel.id}`)}
      className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700/60 rounded-lg p-4 cursor-pointer hover:border-[var(--color-primary)] hover:shadow-md transition-all group"
    >
      <div className="flex items-start justify-between mb-2">
        <div>
          <p className="text-xs font-mono text-gray-500 dark:text-gray-400">{parcel.id}</p>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{parcel.ownerName}</h3>
        </div>
        <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-[var(--color-primary)] transition-colors" />
      </div>

      <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 mb-3">
        <MapPin className="w-3 h-3" />
        <span>{parcel.village}, {parcel.taluk}</span>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <StatusBadge status={parcel.status} />
          <RiskBadge level={parcel.riskLevel} />
        </div>
        <span className="text-xs font-mono text-gray-500 dark:text-gray-400">{parcel.area} {parcel.areaUnit}</span>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-gray-500 dark:text-gray-400">Survey: {parcel.surveyNumber}</span>
        <div className="flex items-center gap-1">
          <span className="text-xs text-gray-400">Health</span>
          <div className="w-16 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full ${parcel.dataHealthScore >= 80 ? "bg-emerald-500" : parcel.dataHealthScore >= 60 ? "bg-amber-500" : "bg-red-500"}`}
              style={{ width: `${parcel.dataHealthScore}%` }}
            />
          </div>
          <span className="text-xs font-mono text-gray-500">{parcel.dataHealthScore}%</span>
        </div>
      </div>
    </div>
  );
}

export default ParcelCard;
