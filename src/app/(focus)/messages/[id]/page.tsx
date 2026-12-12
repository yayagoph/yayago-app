import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findYaya, SAMPLE_YAYAS } from "@/data/sampleYayas";
import { ChatThread } from "./ChatThread";

export function generateStaticParams() {
  return SAMPLE_YAYAS.map((y) => ({ id: y.id }));
}

export const metadata: Metadata = { title: "Chat" };

export default async function ChatPage({
  params,
}: PageProps<"/messages/[id]">) {
  const { id } = await params;
  const yaya = findYaya(id);
  if (!yaya) notFound();
  return <ChatThread yaya={yaya} />;
}
