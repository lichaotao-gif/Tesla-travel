export interface TripRequest {
  departure: string;
  destination: string;
  days: number;
  preferences: string[];
}

export interface TripSpot {
  id: string;
  type: "scenic" | "food";
  name: string;
  description: string;
  location?: string;
  order: number;
  estimatedCost?: number;
  arrivedAt?: string;
  actualCost?: number;
}

export interface Trip {
  id: string;
  createdAt: string;
  request: TripRequest;
  status: "draft" | "ongoing" | "completed";
  visibility: "private" | "public";
  equipment: string[];
  totalDistanceKm: number;
  estimatedElectricityCost: number;
  estimatedFoodCost: number;
  destinationGuide: string;
  spots: TripSpot[];
}

export interface TripSummary {
  tripId: string;
  totalDistanceKm: number;
  totalElectricityCost: number;
  totalFoodCost: number;
  spotsVisited: number;
  spotsTotal: number;
  timeline: { spotName: string; arrivedAt: string; cost?: number }[];
}

export interface PublicGuideItem {
  id: string;
  title: string;
  departure: string;
  destination: string;
  days: number;
  createdAt: string;
  totalDistanceKm: number;
  spotsCount: number;
}
