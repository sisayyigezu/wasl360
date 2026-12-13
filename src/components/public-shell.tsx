import type { ReactNode } from "react";

import { type Locale, type SectionId } from "@/lib/content";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function PublicShell({
  children,
  locale,
  activeSection,
}: {
  children: ReactNode;
  locale: Locale;
  activeSection?: SectionId;
}) {
  return (
    <div className="site-shell">
      <SiteHeader activeSection={activeSection} locale={locale} />
      {children}
      <SiteFooter locale={locale} />
    </div>
  );
}
