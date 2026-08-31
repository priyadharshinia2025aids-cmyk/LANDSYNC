import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, Filter, X } from "lucide-react";
import { searchParcels } from "../../services/parcelService";
import { ParcelCard } from "../../components/ui/ParcelCard";
import { EmptyState } from "../../components/ui/EmptyState";
import type { ParcelStatus, RiskLevel } from "../../types";

export default function ParcelSearch() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [district, setDistrict] = useState("");
  const [status, setStatus] = useState<ParcelStatus | "">("");
  const [riskLevel, setRiskLevel] = useState<RiskLevel | "">("");
  const [showFilters, setShowFilters] = useState(false);

  const results = useMemo(
    () => searchParcels({ query, district: district || undefined, status: (status as ParcelStatus) || undefined, riskLevel: (riskLevel as RiskLevel) || undefined }),
    [query, district, status, riskLevel]
  );

  const clearFilters = () => { setDistrict(""); setStatus(""); setRiskLevel(""); };
  const hasFilters = district || status || riskLevel;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Parcel Search</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Search and filter land parcels across Tamil Nadu</p>
      </div>

      {/* Search bar */}
      <div className="flex gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by parcel ID, survey number, owner name, village..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button
          onClick={() => setShowFilters((s) => !s)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm border transition-colors ${showFilters ? "bg-blue-600 text-white border-blue-600" : "bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"}`}
        >
          <Filter className="w-4 h-4" />
          Filters {hasFilters && <span className="w-1.5 h-1.5 rounded-full bg-red-400" />}
        </button>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg p-4 mb-4">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">District</label>
              <select value={district} onChange={(e) => setDistrict(e.target.value)} className="input-field">
                <option value="">All Districts</option>
                <option>Chennai</option>
                <option>Chengalpattu</option>
                <option>Tiruvallur</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value as ParcelStatus)} className="input-field">
                <option value="">All Statuses</option>
                <option value="verified">Verified</option>
                <option value="pending">Pending</option>
                <option value="mismatch">Mismatch</option>
                <option value="encumbrance">Encumbrance</option>
                <option value="flagged">Flagged</option>
                <option value="transferred">Transferred</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Risk Level</label>
              <select value={riskLevel} onChange={(e) => setRiskLevel(e.target.value as RiskLevel)} className="input-field">
                <option value="">All Risk Levels</option>
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
                <option value="CRITICAL">Critical</option>
              </select>
            </div>
          </div>
          {hasFilters && (
            <button onClick={clearFilters} className="flex items-center gap-1 text-xs text-red-500 hover:underline mt-3">
              <X className="w-3 h-3" /> Clear filters
            </button>
          )}
        </div>
      )}

      {/* Results */}
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm text-gray-500 dark:text-gray-400 font-mono">{results.length} parcels found</p>
      </div>

      {results.length === 0 ? (
        <EmptyState icon={Search} title="No parcels found" description="Try adjusting your search query or filters." />
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {results.map((parcel) => (
            <ParcelCard key={parcel.id} parcel={parcel} />
          ))}
        </div>
      )}
    </div>
  );
}
