import type { Trip, TripSummary } from "./types";

export function buildSummary(trip: Trip): TripSummary {
  const withArrival = trip.spots.filter((s) => s.arrivedAt);
  const totalFoodCost = trip.spots.reduce(
    (sum, s) => sum + (s.actualCost ?? 0),
    0
  );
  const timeline = withArrival
    .sort((a, b) => new Date(a.arrivedAt!).getTime() - new Date(b.arrivedAt!).getTime())
    .map((s) => ({
      spotName: s.name,
      arrivedAt: s.arrivedAt!,
      cost: s.actualCost,
    }));
  return {
    tripId: trip.id,
    totalDistanceKm: trip.totalDistanceKm,
    totalElectricityCost: trip.estimatedElectricityCost,
    totalFoodCost,
    spotsVisited: withArrival.length,
    spotsTotal: trip.spots.length,
    timeline,
  };
}
