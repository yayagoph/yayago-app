import type {
  BookingRequest,
  BookingStatus,
  BookingType,
  RateType,
  TrustBadge,
} from "./types";

export const RATE_TYPE_LABEL: Record<RateType, string> = {
  hourly: "/hr",
  daily: "/day",
  monthly: "/mo",
};

export const RATE_TYPE_NAME: Record<RateType, string> = {
  hourly: "Hourly",
  daily: "Daily",
  monthly: "Monthly",
};

export const BOOKING_TYPE_LABEL: Record<BookingType, string> = {
  "one-time": "One-time babysitting",
  "stay-out": "Stay-out yaya",
  "stay-in": "Stay-in yaya",
};

export const BOOKING_TYPE_HINT: Record<BookingType, string> = {
  "one-time": "A few hours on a specific day",
  "stay-out": "Comes daily, goes home at night",
  "stay-in": "Lives with your family",
};

export const TRUST_BADGE_LABEL: Record<TrustBadge, string> = {
  "valid-id": "Valid ID",
  "nbi-clearance": "NBI Clearance",
  "barangay-clearance": "Barangay Clearance",
  "tesda-certified": "TESDA Certified",
  "cpr-first-aid": "CPR / First Aid",
};

export const BOOKING_STATUS_LABEL: Record<BookingStatus, string> = {
  pending: "Pending",
  accepted: "Accepted",
  declined: "Declined",
  cancelled: "Cancelled",
};

const peso = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 0,
});

export function formatPeso(amount: number): string {
  return peso.format(amount);
}

export function formatBookingWhen(b: BookingRequest): string {
  const date = new Date(`${b.startDate}T00:00:00`).toLocaleDateString("en-PH", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
  if (b.type === "one-time" && b.startTime && b.endTime) {
    return `${date} · ${formatTime(b.startTime)} – ${formatTime(b.endTime)}`;
  }
  return `Starts ${date}`;
}

/** "13:30" → "1:30 PM" */
export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${suffix}`;
}
