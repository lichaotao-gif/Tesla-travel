"use client";

import { useState, useCallback } from "react";
import type { Trip, TripSpot } from "@/lib/types";
import { MOCK_TRIPS } from "@/lib/mock-data";

const STORAGE_KEY = "tesla-tripbook-trips";

function loadTrips(): Trip[] {
  if (typeof window === "undefined") return MOCK_TRIPS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Trip[];
      return parsed.length ? parsed : MOCK_TRIPS;
    }
  } catch {
    // ignore
  }
  return MOCK_TRIPS;
}

function saveTrips(trips: Trip[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
  } catch {
    // ignore
  }
}

export function useLocalTrips() {
  const [trips, setTrips] = useState<Trip[]>(loadTrips);

  const persist = useCallback((next: Trip[]) => {
    setTrips(next);
    saveTrips(next);
  }, []);

  const getTripById = useCallback(
    (id: string) => trips.find((t) => t.id === id),
    [trips]
  );

  const addTrip = useCallback(
    (trip: Trip) => {
      persist([trip, ...trips]);
      return trip.id;
    },
    [trips, persist]
  );

  const updateTrip = useCallback(
    (id: string, patch: Partial<Trip>) => {
      const next = trips.map((t) =>
        t.id === id ? { ...t, ...patch } : t
      );
      persist(next);
    },
    [trips, persist]
  );

  const updateSpot = useCallback(
    (tripId: string, spotId: string, patch: Partial<TripSpot>) => {
      const next = trips.map((t) => {
        if (t.id !== tripId) return t;
        return {
          ...t,
          spots: t.spots.map((s) =>
            s.id === spotId ? { ...s, ...patch } : s
          ),
        };
      });
      persist(next);
    },
    [trips, persist]
  );

  const startTrip = useCallback(
    (id: string) => updateTrip(id, { status: "ongoing" }),
    [updateTrip]
  );

  const completeTrip = useCallback(
    (id: string) => updateTrip(id, { status: "completed" }),
    [updateTrip]
  );

  const setVisibility = useCallback(
    (id: string, visibility: "private" | "public") =>
      updateTrip(id, { visibility }),
    [updateTrip]
  );

  return {
    trips,
    getTripById,
    addTrip,
    updateTrip,
    updateSpot,
    startTrip,
    completeTrip,
    setVisibility,
  };
}
