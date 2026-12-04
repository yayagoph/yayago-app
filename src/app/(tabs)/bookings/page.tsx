import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingsList } from "./BookingsList";

export const metadata: Metadata = { title: "Bookings" };

export default function BookingsPage() {
  return (
    <main className="px-5 pt-6">
      <h1 className="mb-4 text-2xl font-extrabold">Bookings</h1>
      <Suspense>
        <BookingsList />
      </Suspense>
    </main>
  );
}
