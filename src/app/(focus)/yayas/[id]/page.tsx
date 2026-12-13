import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findYaya, SAMPLE_YAYAS } from "@/data/sampleYayas";
import { YayaProfile } from "./YayaProfile";

export function generateStaticParams() {
  return SAMPLE_YAYAS.map((y) => ({ id: y.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/yayas/[id]">): Promise<Metadata> {
  const { id } = await params;
  const yaya = findYaya(id);
  return {
    title: yaya ? `${yaya.name}, yaya in ${yaya.area}` : "Yaya not found",
  };
}

export default async function YayaPage({ params }: PageProps<"/yayas/[id]">) {
  const { id } = await params;
  const yaya = findYaya(id);
  if (!yaya) notFound();
  return <YayaProfile yaya={yaya} />;
}
