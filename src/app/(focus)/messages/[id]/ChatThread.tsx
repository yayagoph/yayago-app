"use client";

import { Send } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ButtonLink, Card } from "@/components/ui";
import { YayaAvatar } from "@/components/yaya";
import { useBookings } from "@/data/hooks";
import { BOOKING_TYPE_LABEL, formatBookingWhen } from "@/domain/labels";
import type { Yaya } from "@/domain/types";
import { yayaGreeting } from "@/lib/chat";

export function ChatThread({ yaya }: { yaya: Yaya }) {
  const bookings = useBookings();
  const requests = bookings?.filter((b) => b.yayaId === yaya.id) ?? [];
  const latest = requests[0];

  return (
    <main className="flex min-h-dvh flex-col">
      <PageHeader
        fallbackHref="/messages"
        title={yaya.name}
        action={
          <Link
            href={`/yayas/${yaya.id}`}
            aria-label={`View ${yaya.name}'s profile`}
          >
            <YayaAvatar yaya={yaya} size={36} className="size-9 rounded-full" />
          </Link>
        }
      />

      <div className="flex-1 space-y-3 px-5 pb-28">
        {bookings === undefined ? null : !latest ? (
          <Card className="mt-6 text-center">
            <p className="font-bold">Chat opens after a booking request</p>
            <p className="text-ink-soft mt-1 text-sm">
              To keep yayas safe from spam, you can message them once
              you&apos;ve sent a request.
            </p>
            <ButtonLink href={`/yayas/${yaya.id}/book`} className="mt-4">
              Request a booking
            </ButtonLink>
          </Card>
        ) : (
          <>
            <p className="text-ink-faint pt-2 text-center text-xs">
              Preview conversation
            </p>
            <div className="bg-brand-500 text-on-brand ml-auto max-w-[80%] rounded-3xl rounded-br-md px-4 py-3 text-sm">
              <p className="font-semibold">Booking request sent</p>
              <p className="opacity-90">
                {BOOKING_TYPE_LABEL[latest.type]} · {formatBookingWhen(latest)}
              </p>
              {latest.notes && (
                <p className="mt-1 opacity-90">“{latest.notes}”</p>
              )}
            </div>
            <div className="bg-card border-line max-w-[80%] rounded-3xl rounded-bl-md border px-4 py-3 text-sm">
              {yayaGreeting(yaya)}
            </div>
          </>
        )}
      </div>

      {latest && (
        <form
          onSubmit={(e) => e.preventDefault()}
          className="border-line bg-card frame fixed inset-x-0 bottom-0 flex items-center gap-2 border-t px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
        >
          <label className="flex-1">
            <span className="sr-only">Message</span>
            <input
              disabled
              placeholder="Live chat is coming soon"
              className="bg-mist placeholder:text-ink-faint w-full rounded-full px-4 py-2.5 text-sm"
            />
          </label>
          <button
            type="submit"
            disabled
            aria-label="Send"
            className="bg-brand-500 text-on-brand grid size-11 shrink-0 place-items-center rounded-full opacity-50"
          >
            <Send className="size-4" />
          </button>
        </form>
      )}
    </main>
  );
}
