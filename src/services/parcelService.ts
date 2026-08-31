import { DEMO_PARCELS } from "../data/demo";
import type { Parcel, ParcelStatus, RiskLevel } from "../types";

export interface ParcelFilters {
  district?: string;
  taluk?: string;
  village?: string;
  status?: ParcelStatus;
  riskLevel?: RiskLevel;
  query?: string;
}

export function getAllParcels(): Parcel[] {
  return DEMO_PARCELS;
}

export function getParcelById(id: string): Parcel | undefined {
  return DEMO_PARCELS.find((p) => p.id === id);
}

export function searchParcels(filters: ParcelFilters): Parcel[] {
  let results = [...DEMO_PARCELS];
  if (filters.district) {
    results = results.filter((p) => p.district.toLowerCase().includes(filters.district!.toLowerCase()));
  }
  if (filters.taluk) {
    results = results.filter((p) => p.taluk.toLowerCase().includes(filters.taluk!.toLowerCase()));
  }
  if (filters.village) {
    results = results.filter((p) => p.village.toLowerCase().includes(filters.village!.toLowerCase()));
  }
  if (filters.status) {
    results = results.filter((p) => p.status === filters.status);
  }
  if (filters.riskLevel) {
    results = results.filter((p) => p.riskLevel === filters.riskLevel);
  }
  if (filters.query) {
    const q = filters.query.toLowerCase();
    results = results.filter(
      (p) =>
        p.id.toLowerCase().includes(q) ||
        p.ownerName.toLowerCase().includes(q) ||
        p.surveyNumber.toLowerCase().includes(q) ||
        p.village.toLowerCase().includes(q)
    );
  }
  return results;
}
