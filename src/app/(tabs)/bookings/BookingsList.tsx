"use client";

import { CalendarDays, CheckCircle2, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ButtonLink, Card, cx } from "@/components/ui";
import { YayaAvatar } from "@/components/yaya";
import { repository, useBookings } from "@/data/hooks";
import { canCancel } from "@/domain/bookings";
import {
  BOOKING_STATUS_LABEL,
  BOOKING_TYPE_LABEL,
  formatBookingWhen,
} from "@/domain/labels";
import type { BookingStatus } from "@/domain/types";

const STATUS_STYLE: Record<BookingStatus, string> = {
  pending: "bg-[#fdf0d8] text-[#8a5a12]",
  accepted: "bg-brand-100 text-brand-700",
  declined: "bg-heart/10 text-heart",
  cancelled: "bg-mist text-ink-faint",
};

export function BookingsList() {
  const bookings = useBookings();
  const newId = useSearchParams().get("new");

  if (bookings === undefined) return null;

  if (bookings.length === 0) {
    return (
      <Card className="p-8 text-center">
        <CalendarDays className="text-brand-400 mx-auto size-10" aria-hidden />
        <p className="mt-3 font-bold">No bookings yet</p>
        <p className="text-ink-soft mt-1 text-sm">
          Find a yaya you like and send a booking request. It will show up here.
        </p>
        <ButtonLink href="/yayas" className="mt-5">
          Find yayas
        </ButtonLink>
      </Card>
    );
  }

  return (
    <>
      {newId && bookings.some((b) => b.id === newId) && (
        <p
          role="status"
          className="bg-brand-100 text-brand-700 mb-4 flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium"
        >
          <CheckCircle2 className="size-5 shrink-0" aria-hidden />
          Request sent! The yaya usually replies within a few hours.
        </p>
      )}
      <ul className="space-y-3">
        {bookings.map((b) => {
          const yaya = repository.getYaya(b.yayaId);
          if (!yaya) return null;
          return (
            <li key={b.id}>
              <Card className={cx(b.id === newId && "ring-brand-300 ring-2")}>
                <div className="flex items-start gap-3">
                  <Link href={`/yayas/${yaya.id}`}>
                    <YayaAvatar
                      yaya={yaya}
                      size={56}
                      className="size-14 rounded-2xl"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate font-bold">{yaya.name}</p>
                      <span
                        className={cx(
                          "rounded-full px-2.5 py-1 text-[11px] font-bold",
                          STATUS_STYLE[b.status],
                        )}
                      >
                        {BOOKING_STATUS_LABEL[b.status]}
                      </span>
                    </div>
                    <p className="text-ink-soft text-sm">
                      {BOOKING_TYPE_LABEL[b.type]}
                    </p>
                    <p className="text-ink-faint mt-0.5 text-xs">
                      {formatBookingWhen(b)}
                    </p>
                  </div>
                </div>
                {b.notes && (
                  <p className="bg-mist text-ink-soft mt-3 rounded-2xl px-3 py-2 text-xs">
                    “{b.notes}”
                  </p>
                )}
                <div className="mt-3 flex flex-wrap gap-2">
                  <ButtonLink
                    href={`/messages/${yaya.id}`}
                    variant="soft"
                    className="px-4 py-2 text-xs"
                  >
                    <MessageCircle className="size-4" aria-hidden /> Message
                  </ButtonLink>
                  {canCancel(b.status) && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          repository.setBookingStatus(b.id, "cancelled")
                        }
                        className="text-ink-soft hover:bg-mist rounded-full px-4 py-2 text-xs font-semibold"
                      >
                        Cancel request
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          repository.setBookingStatus(b.id, "accepted")
                        }
                        className="text-ink-faint hover:text-ink-soft ml-auto rounded-full px-3 py-2 text-[11px] font-medium underline decoration-dotted"
                        title="Preview only: pretend the yaya accepted"
                      >
                        Demo: yaya accepts
                      </button>
                    </>
                  )}
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
    </>
  );
}
