export interface User {
  id: string;
  phone: string;
  nickname?: string;
}

const AUTH_STORAGE_KEY = "tesla-travel-user";

export function getStoredUser(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

export function setStoredUser(user: User | null) {
  if (typeof window === "undefined") return;
  if (user) {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }
}

export const PENDING_TRIP_KEY = "tesla-travel-pending-trip";

export interface PendingTripForm {
  departure: string;
  destination: string;
  days: string;
  preferences: string[];
}

export function getPendingTripForm(): PendingTripForm | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(PENDING_TRIP_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PendingTripForm;
  } catch {
    return null;
  }
}

export function setPendingTripForm(data: PendingTripForm) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(PENDING_TRIP_KEY, JSON.stringify(data));
}

export function clearPendingTripForm() {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(PENDING_TRIP_KEY);
}
