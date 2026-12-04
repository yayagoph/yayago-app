import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findYaya, SAMPLE_YAYAS } from "@/data/sampleYayas";
import { BookingForm } from "./BookingForm";

export function generateStaticParams() {
  return SAMPLE_YAYAS.map((y) => ({ id: y.id }));
}

export const metadata: Metadata = { title: "Request a booking" };

export default async function BookPage({
  params,
}: PageProps<"/yayas/[id]/book">) {
  const { id } = await params;
  const yaya = findYaya(id);
  if (!yaya) notFound();
  return <BookingForm yaya={yaya} />;
}
