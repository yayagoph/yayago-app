// Core domain vocabulary for Yayago. See GLOSSARY.md for definitions.

export const RATE_TYPES = ["hourly", "daily", "monthly"] as const;
export type RateType = (typeof RATE_TYPES)[number];

export const BOOKING_TYPES = ["one-time", "stay-out", "stay-in"] as const;
export type BookingType = (typeof BOOKING_TYPES)[number];

export const TRUST_BADGES = [
  "valid-id",
  "nbi-clearance",
  "barangay-clearance",
  "tesda-certified",
  "cpr-first-aid",
] as const;
export type TrustBadge = (typeof TRUST_BADGES)[number];

export const LANGUAGES = ["Cebuano", "Tagalog", "English"] as const;
export type Language = (typeof LANGUAGES)[number];

export const CEBU_AREAS = [
  "Lahug",
  "Banilad",
  "Talamban",
  "Mabolo",
  "Guadalupe",
  "Mandaue",
  "Lapu-Lapu",
  "Talisay",
] as const;
export type CebuArea = (typeof CEBU_AREAS)[number];

export const WEEKDAYS = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
] as const;
export type Weekday = (typeof WEEKDAYS)[number];

export const SKILLS = [
  "Infant Care",
  "Toddler Care",
  "Special Needs",
  "Tutoring",
  "Cooking",
  "Light Housekeeping",
  "Montessori",
] as const;
export type Skill = (typeof SKILLS)[number];

/** Price in whole Philippine pesos, keyed by how the yaya charges. */
export type Rates = Partial<Record<RateType, number>>;

export interface Yaya {
  id: string;
  name: string;
  age: number;
  gender: "Female" | "Male";
  area: CebuArea;
  avatar: string;
  bio: string;
  yearsExperience: number;
  rates: Rates;
  bookingTypes: BookingType[];
  languages: Language[];
  skills: Skill[];
  badges: TrustBadge[];
  availableDays: Weekday[];
  hours: string;
  rating: number;
  reviewCount: number;
}

export interface Child {
  name: string;
  age: number;
  allergies: string;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
}

export interface FamilyProfile {
  parentName: string;
  area: CebuArea;
  children: Child[];
  emergencyContact: EmergencyContact;
  preferredBookingType: BookingType;
  scheduleNotes: string;
  specialNeeds: string;
}

export type BookingStatus = "pending" | "accepted" | "declined" | "cancelled";

export interface BookingRequest {
  id: string;
  yayaId: string;
  type: BookingType;
  /** ISO date (yyyy-mm-dd): the care date for one-time, the start date otherwise. */
  startDate: string;
  /** "HH:mm", one-time only. */
  startTime?: string;
  /** "HH:mm", one-time only. */
  endTime?: string;
  notes: string;
  status: BookingStatus;
  /** ISO timestamp. */
  createdAt: string;
}
