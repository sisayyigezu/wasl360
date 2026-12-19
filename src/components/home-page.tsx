import Link from "next/link";

import { ArrowIcon, SectionIcon } from "@/components/section-icon";
import { ParticipationPicker } from "@/components/participation-picker";
import { PublicShell } from "@/components/public-shell";
import { getHomeCopy, localizedPath, sectionIds, type Locale } from "@/lib/content";
import { hasSupabasePublicEnv } from "@/lib/supabase/env";

export function HomePage({ locale }: { locale: Locale }) {
  const copy = getHomeCopy(locale);
  return (
    <PublicShell locale={locale}>
      <main>
        <section className="hero-section">
          <div aria-hidden="true" className="hero-grid-lines" />
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">{copy.hero.kicker}</p>
              <h1 className="display-title hero-title">{copy.hero.title}</h1>
              <p className="hero-description">{copy.hero.description}</p>
              <div className="hero-actions"><Link className="button button-primary" href={localizedPath(locale, "/shop-explore")}>{copy.hero.primaryAction}<ArrowIcon direction="right" /></Link></div>
            </div>
            <div className="hero-entry-panel" aria-label={copy.sectionIntro.title}>
              {sectionIds.map((sectionId) => { const section = copy.sections[sectionId]; return <Link className="hero-entry" href={localizedPath(locale, `/${section.id}`)} key={section.id}><span className="hero-entry-icon"><SectionIcon name={section.id} /></span><span><strong>{section.title}</strong><small>{section.description}</small></span><ArrowIcon direction="right" /></Link>; })}
            </div>
          </div>
        </section>
        <section className="get-involved-section" id="get-involved">
          <div className="get-involved-inner">
            <div className="section-heading-row section-heading-row-tight"><div><p className="eyebrow eyebrow-dark">{locale === "ar" ? "شارك بطريقتك" : "Get involved"}</p><h2 className="display-title section-title">{locale === "ar" ? "شارك بطريقتك" : "Get involved"}</h2></div></div>
            <ParticipationPicker configured={hasSupabasePublicEnv()} locale={locale} />
          </div>
        </section>
      </main>
    </PublicShell>
  );
}
