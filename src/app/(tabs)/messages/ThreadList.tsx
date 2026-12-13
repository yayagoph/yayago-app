"use client";

import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { ButtonLink, Card } from "@/components/ui";
import { YayaAvatar } from "@/components/yaya";
import { repository, useBookings } from "@/data/hooks";
import { yayaGreeting } from "@/lib/chat";

export function ThreadList() {
  const bookings = useBookings();
  if (bookings === undefined) return null;

  // One thread per yaya the parent has requested, most recent first.
  const yayaIds = [...new Set(bookings.map((b) => b.yayaId))];

  if (yayaIds.length === 0) {
    return (
      <Card className="p-8 text-center">
        <MessageCircle className="text-brand-400 mx-auto size-10" aria-hidden />
        <p className="mt-3 font-bold">No conversations yet</p>
        <p className="text-ink-soft mt-1 text-sm">
          Chat opens once you send a yaya a booking request.
        </p>
        <ButtonLink href="/yayas" className="mt-5">
          Find yayas
        </ButtonLink>
      </Card>
    );
  }

  return (
    <ul className="space-y-2">
      {yayaIds.map((id) => {
        const yaya = repository.getYaya(id);
        if (!yaya) return null;
        return (
          <li key={id}>
            <Link
              href={`/messages/${id}`}
              className="bg-card border-line flex items-center gap-3 rounded-3xl border p-3"
            >
              <YayaAvatar
                yaya={yaya}
                size={48}
                className="size-12 rounded-full"
              />
              <div className="min-w-0 flex-1">
                <p className="font-bold">{yaya.name}</p>
                <p className="text-ink-soft truncate text-sm">
                  {yayaGreeting(yaya)}
                </p>
              </div>
              <span
                className="bg-brand-500 size-2.5 rounded-full"
                aria-label="Unread"
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
