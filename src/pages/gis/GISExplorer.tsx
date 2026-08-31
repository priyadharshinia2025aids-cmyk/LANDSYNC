import { useState, useEffect } from "react";
import { MapContainer, TileLayer, GeoJSON, useMap } from "react-leaflet";
import { Search, Layers, X, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "leaflet/dist/leaflet.css";
import type { Layer, PathOptions } from "leaflet";
import { DEMO_PARCELS } from "../../data/demo";
import type { Parcel } from "../../types";
import { StatusBadge, RiskBadge } from "../../components/ui/Badge";

const STATUS_COLORS: Record<string, string> = {
  verified: "#10b981",
  pending: "#f59e0b",
  mismatch: "#ef4444",
  encumbrance: "#8b5cf6",
  transferred: "#3b82f6",
  flagged: "#f97316",
};

function MapLegend() {
  return (
    <div className="absolute bottom-4 left-4 z-[1000] bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg p-3 shadow-md">
      <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">Legend</p>
      {Object.entries(STATUS_COLORS).map(([status, color]) => (
        <div key={status} className="flex items-center gap-2 mb-1">
          <div className="w-3 h-3 rounded-sm opacity-80" style={{ backgroundColor: color }} />
          <span className="text-xs text-gray-600 dark:text-gray-400 capitalize">{status}</span>
        </div>
      ))}
    </div>
  );
}

export default function GISExplorer() {
  const navigate = useNavigate();
  const [selectedParcel, setSelectedParcel] = useState<Parcel | null>(null);
  const [search, setSearch] = useState("");
  const [showLayers, setShowLayers] = useState(false);
  const [layers, setLayers] = useState({ cadastral: true, landUse: false, admin: false });

  const geoData = {
    type: "FeatureCollection" as const,
    features: DEMO_PARCELS
      .filter((p) => !search || p.id.toLowerCase().includes(search.toLowerCase()) || p.ownerName.toLowerCase().includes(search.toLowerCase()))
      .map((p) => p.geoFeature),
  };

  function styleFeature(feature: GeoJSON.Feature | undefined): PathOptions {
    const status = feature?.properties?.status ?? "pending";
    return {
      color: STATUS_COLORS[status] ?? "#gray",
      weight: 2,
      opacity: 0.9,
      fillColor: STATUS_COLORS[status] ?? "#gray",
      fillOpacity: 0.35,
    };
  }

  function onEachFeature(feature: GeoJSON.Feature, layer: Layer) {
    layer.on("click", () => {
      const parcel = DEMO_PARCELS.find((p) => p.id === feature.properties?.parcelId);
      if (parcel) setSelectedParcel(parcel);
    });
  }

  return (
    <div className="relative h-full flex">
      {/* Map */}
      <div className="flex-1 relative">
        <MapContainer
          center={[13.0, 80.2]}
          zoom={11}
          style={{ height: "100%", width: "100%" }}
          zoomControl={false}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://openstreetmap.org">OpenStreetMap</a>'
          />
          {layers.cadastral && (
            <GeoJSON
              key={search}
              data={geoData}
              style={styleFeature}
              onEachFeature={onEachFeature}
            />
          )}
        </MapContainer>

        {/* Search */}
        <div className="absolute top-4 left-4 z-[1000] flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search parcel ID or owner..."
              className="pl-8 pr-4 py-2 text-sm bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg shadow-md w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white placeholder-gray-400"
            />
          </div>
          <button
            onClick={() => setShowLayers((s) => !s)}
            className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg p-2 shadow-md hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            <Layers className="w-4 h-4 text-gray-600 dark:text-gray-300" />
          </button>
        </div>

        {/* Layer controls */}
        {showLayers && (
          <div className="absolute top-14 left-36 z-[1000] bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg p-3 shadow-md">
            <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">Layers</p>
            {Object.entries(layers).map(([key, val]) => (
              <label key={key} className="flex items-center gap-2 mb-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={val}
                  onChange={(e) => setLayers((l) => ({ ...l, [key]: e.target.checked }))}
                  className="rounded"
                />
                <span className="text-xs text-gray-600 dark:text-gray-400 capitalize">{key.replace(/([A-Z])/g, " $1")}</span>
              </label>
            ))}
          </div>
        )}

        <MapLegend />
      </div>

      {/* Side panel */}
      {selectedParcel && (
        <div className="w-72 bg-white dark:bg-[#111827] border-l border-gray-200 dark:border-gray-700 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-700">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Parcel Details</h3>
            <button onClick={() => setSelectedParcel(null)} className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800">
              <X className="w-4 h-4 text-gray-500" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div>
              <p className="text-xs font-mono text-blue-600 dark:text-blue-400">{selectedParcel.id}</p>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">{selectedParcel.ownerName}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{selectedParcel.village}, {selectedParcel.taluk}</p>
            </div>

            <div className="flex gap-2 flex-wrap">
              <StatusBadge status={selectedParcel.status} />
              <RiskBadge level={selectedParcel.riskLevel} />
            </div>

            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "Survey No.", value: selectedParcel.surveyNumber },
                { label: "Area", value: `${selectedParcel.area} ${selectedParcel.areaUnit}` },
                { label: "Land Use", value: selectedParcel.landUse },
                { label: "Risk Score", value: `${selectedParcel.riskScore}/100` },
                { label: "Health", value: `${selectedParcel.dataHealthScore}%` },
                { label: "District", value: selectedParcel.district },
              ].map((item) => (
                <div key={item.label} className="bg-gray-50 dark:bg-gray-800 rounded p-2">
                  <p className="text-xs text-gray-500 dark:text-gray-400">{item.label}</p>
                  <p className="text-xs font-mono font-semibold text-gray-900 dark:text-white">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <button
                onClick={() => navigate(`/parcels/${selectedParcel.id}`)}
                className="w-full flex items-center justify-center gap-2 bg-[#1a3a5c] dark:bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:opacity-90"
              >
                Full Profile <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate(`/verify?parcelId=${selectedParcel.id}`)}
                className="w-full flex items-center justify-center gap-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                Run Verification
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
