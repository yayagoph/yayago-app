import type {
  BookingRequest,
  BookingStatus,
  FamilyProfile,
  Yaya,
} from "@/domain/types";

/**
 * Everything the UI reads or writes goes through this interface.
 * v1 is backed by localStorage (see localRepository.ts); a Supabase implementation
 * can replace it without touching screens. See docs/adr/0001.
 */
export interface YayagoRepository {
  listYayas(): Yaya[];
  getYaya(id: string): Yaya | undefined;

  getFamilyProfile(): FamilyProfile | null;
  saveFamilyProfile(profile: FamilyProfile): void;

  hasSeenWelcome(): boolean;
  markWelcomeSeen(): void;

  getFavoriteIds(): string[];
  toggleFavorite(yayaId: string): void;

  getBookings(): BookingRequest[];
  addBooking(booking: BookingRequest): void;
  setBookingStatus(id: string, status: BookingStatus): void;

  /** Clears all saved demo data. */
  reset(): void;

  /** Notifies when any stored data changes (this tab or another). Returns an unsubscribe fn. */
  subscribe(listener: () => void): () => void;
}
