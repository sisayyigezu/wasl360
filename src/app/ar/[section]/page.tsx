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
  searchParams,
}: {
  params: Promise<{ section: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { section } = await params;
  const submission = (await searchParams).submission;

  if (!isSectionId(section)) {
    notFound();
  }

  return (
    <PublicSectionPage
      locale="ar"
      initialSubmissionMode={submission === "signal" || submission === "opportunity" ? submission : undefined}
      section={getSectionContent("ar", section as SectionId)}
    />
  );
}
