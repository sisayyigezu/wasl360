import type { ReactNode } from "react";

import { type Locale, type SectionId } from "@/lib/content";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function PublicShell({
  children,
  locale,
  activeSection,
  currentPath,
}: {
  children: ReactNode;
  locale: Locale;
  activeSection?: SectionId;
  currentPath?: string;
}) {
  return (
    <div className="site-shell">
      <SiteHeader activeSection={activeSection} currentPath={currentPath} locale={locale} />
      {children}
      <SiteFooter locale={locale} />
    </div>
  );
}
