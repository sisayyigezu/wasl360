import Link from "next/link";

import { ArrowIcon, SectionIcon } from "@/components/section-icon";
import { PublicShell } from "@/components/public-shell";
import { getHomeCopy, localizedPath, sectionIds, type Locale } from "@/lib/content";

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
              <div className="hero-actions">
                <Link className="button button-primary" href={localizedPath(locale, "/shop-explore")}>
                  {copy.hero.primaryAction}<ArrowIcon direction="right" />
                </Link>
              </div>
            </div>
            <div className="hero-entry-panel" aria-label={copy.sectionIntro.title}>
              {sectionIds.map((sectionId) => {
                const section = copy.sections[sectionId];
                return (
                  <Link className="hero-entry" href={localizedPath(locale, `/${section.id}`)} key={section.id}>
                    <span className="hero-entry-icon"><SectionIcon name={section.id} /></span>
                    <span><strong>{section.title}</strong><small>{section.description}</small></span>
                    <ArrowIcon direction="right" />
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
        <section className="section-block section-block-first" id="explore">
          <div className="section-heading-row">
            <div><p className="eyebrow eyebrow-dark">{copy.sectionIntro.kicker}</p><h2 className="display-title section-title">{copy.sectionIntro.title}</h2></div>
            <p className="section-lede">{copy.sectionIntro.description}</p>
          </div>
          <div className="section-card-grid">
            {sectionIds.map((sectionId, index) => {
              const section = copy.sections[sectionId];
              return <Link className={`section-card section-card-${index + 1}`} href={localizedPath(locale, `/${section.id}`)} key={section.id}>
                <div className="section-card-topline"><span className="section-number">0{index + 1}</span><span className="section-card-icon"><SectionIcon name={section.id} /></span></div>
                <div className="section-card-copy"><p className="card-kicker">{section.kicker}</p><h3>{section.title}</h3><p>{section.description}</p></div>
                <span className="card-link-label">{locale === "ar" ? "اكتشف المسار" : "Explore"}<ArrowIcon direction="right" /></span>
              </Link>;
            })}
          </div>
        </section>
        <section className="get-involved-section" id="get-involved">
          <div className="get-involved-inner">
            <div className="section-heading-row section-heading-row-tight">
              <div><p className="eyebrow eyebrow-dark">{locale === "ar" ? "شارك بطريقتك" : "Get involved"}</p><h2 className="display-title section-title">{locale === "ar" ? "ابدأ بخطوة واضحة." : "Start with a clear next step."}</h2></div>
              <p className="section-lede">{locale === "ar" ? "شارك اهتماماً أو فكرة، أو انشر فرصة يمكن للآخرين اكتشافها." : "Share an interest or idea, or post an opportunity for others to discover."}</p>
            </div>
            <div className="get-involved-list">
              <Link className="get-involved-row" href={localizedPath(locale, "/shop-explore#submission-choice-shop-explore")}><span className="get-involved-icon">+</span><span><strong>{locale === "ar" ? "شارك اهتماماً أو فكرة" : "Share an interest or idea"}</strong><small>{locale === "ar" ? "أخبرنا بما تبحث عنه." : "Tell us what you are looking for."}</small></span><ArrowIcon direction="right" /></Link>
              <Link className="get-involved-row" href={localizedPath(locale, "/build-collaborate#submission-choice-build-collaborate")}><span className="get-involved-icon">↗</span><span><strong>{locale === "ar" ? "انشر فرصة" : "Post an opportunity"}</strong><small>{locale === "ar" ? "شارك منتجاً أو مورداً أو تعاوناً." : "Offer a product, resource or collaboration."}</small></span><ArrowIcon direction="right" /></Link>
            </div>
          </div>
        </section>
      </main>
    </PublicShell>
  );
}
