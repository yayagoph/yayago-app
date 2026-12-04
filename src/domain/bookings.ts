import type {
  BookingRequest,
  BookingStatus,
  BookingType,
  RateType,
  Yaya,
} from "./types";

export interface BookingDraft {
  type: BookingType;
  startDate: string;
  startTime?: string;
  endTime?: string;
  notes: string;
}

export type BookingErrors = Partial<Record<keyof BookingDraft, string>>;

export const MAX_NOTES_LENGTH = 500;

/**
 * Checks a booking draft. `today` is an ISO date (yyyy-mm-dd) passed in by the caller
 * so the rule stays pure and testable.
 */
export function validateBookingDraft(
  draft: BookingDraft,
  yaya: Yaya,
  today: string,
): BookingErrors {
  const errors: BookingErrors = {};

  if (!yaya.bookingTypes.includes(draft.type)) {
    errors.type = `${yaya.name} does not offer this type of booking.`;
  }

  if (!draft.startDate) {
    errors.startDate = "Choose a date.";
  } else if (draft.startDate < today) {
    errors.startDate = "That date is in the past.";
  }

  if (draft.type === "one-time") {
    if (!draft.startTime) errors.startTime = "Choose a start time.";
    if (!draft.endTime) errors.endTime = "Choose an end time.";
    else if (
      draft.startTime &&
      minutes(draft.endTime) <= minutes(draft.startTime)
    ) {
      errors.endTime = "End time must be after the start time.";
    }
  }

  if (draft.notes.length > MAX_NOTES_LENGTH) {
    errors.notes = `Keep notes under ${MAX_NOTES_LENGTH} characters.`;
  }

  return errors;
}

const RATE_PREFERENCE: Record<BookingType, RateType[]> = {
  "one-time": ["hourly"],
  "stay-out": ["daily", "monthly"],
  "stay-in": ["monthly"],
};

/** The rate a yaya charges for a booking type, or undefined if they have none that fits. */
export function priceForBookingType(
  yaya: Yaya,
  type: BookingType,
): { rateType: RateType; amount: number } | undefined {
  for (const rateType of RATE_PREFERENCE[type]) {
    const amount = yaya.rates[rateType];
    if (amount !== undefined) return { rateType, amount };
  }
  return undefined;
}

export function estimateOneTimeCost(
  yaya: Yaya,
  start: string,
  end: string,
): number | undefined {
  const hourly = yaya.rates.hourly;
  const duration = minutes(end) - minutes(start);
  if (hourly === undefined || !(duration > 0)) return undefined;
  return Math.round((duration / 60) * hourly);
}

export function createBookingRequest(
  draft: BookingDraft,
  yayaId: string,
  meta: { id: string; now: string },
): BookingRequest {
  const request: BookingRequest = {
    id: meta.id,
    yayaId,
    type: draft.type,
    startDate: draft.startDate,
    notes: draft.notes.trim(),
    status: "pending",
    createdAt: meta.now,
  };
  if (draft.type === "one-time") {
    request.startTime = draft.startTime;
    request.endTime = draft.endTime;
  }
  return request;
}

export function canCancel(status: BookingStatus): boolean {
  return status === "pending";
}

function minutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}
