import { notFound } from "next/navigation";

import { PublicSectionPage } from "@/components/public-section-page";
import {
  getSectionContent,
  isSectionId,
  sectionIds,
  type SectionId,
} from "@/lib/content";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return sectionIds.map((section) => ({ section }));
}

export default async function ArabicSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;

  if (!isSectionId(section)) {
    notFound();
  }

  return (
    <PublicSectionPage
      locale="ar"
      section={getSectionContent("ar", section as SectionId)}
    />
  );
}
