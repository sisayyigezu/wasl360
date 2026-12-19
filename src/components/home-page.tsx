import Link from "next/link";

import {
  getHomeCopy,
  localizedPath,
  sectionIds,
  type Locale,
} from "@/lib/content";
import { ArrowIcon } from "@/components/section-icon";
import { PublicShell } from "@/components/public-shell";
import { SectionIcon } from "@/components/section-icon";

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
                  {copy.hero.primaryAction}
                  <ArrowIcon direction="right" />
                </Link>
                <Link className="text-link" href="#how-it-works">
                  {copy.hero.secondaryAction}
                  <ArrowIcon />
                </Link>
              </div>
              <p className="hero-note">
                <span aria-hidden="true" className="hero-note-dot" />
                {copy.hero.note}
              </p>
            </div>

            <div className="hero-art-wrap">
              <div className="hero-brief-lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="hero-art-caption">
                <p className="caption-label">{copy.hero.visualLabel}</p>
                <p className="caption-title">{copy.hero.visualTitle}</p>
                <p className="caption-body">{copy.hero.visualBody}</p>
              </div>
              <div aria-hidden="true" className="hero-art-stamp">
                24°
              </div>
            </div>
          </div>
        </section>

        <section className="section-block section-block-first" id="explore">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow eyebrow-dark">{copy.sectionIntro.kicker}</p>
              <h2 className="display-title section-title">{copy.sectionIntro.title}</h2>
            </div>
            <p className="section-lede">{copy.sectionIntro.description}</p>
          </div>

          <div className="section-card-grid">
            {sectionIds.map((sectionId, index) => {
              const section = copy.sections[sectionId];

              return (
                <Link
                  className={`section-card section-card-${index + 1}`}
                  href={localizedPath(locale, `/${section.id}`)}
                  key={section.id}
                >
                  <div className="section-card-topline">
                    <span className="section-number">0{index + 1}</span>
                    <span className="section-card-icon">
                      <SectionIcon name={section.id} />
                    </span>
                  </div>
                  <div className="section-card-copy">
                    <p className="card-kicker">{section.kicker}</p>
                    <h3>{section.title}</h3>
                    <p>{section.description}</p>
                  </div>
                  <span className="card-link-label">
                    {locale === "ar" ? "اكتشف المسار" : "Explore the path"}
                    <ArrowIcon direction="right" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="how-section-inner">
            <div className="how-intro">
              <p className="eyebrow eyebrow-light">{copy.howItWorks.kicker}</p>
              <h2 className="display-title how-title">{copy.howItWorks.title}</h2>
              <p className="how-description">{copy.howItWorks.description}</p>
            </div>
            <ol className="how-steps">
              {copy.howItWorks.steps.map((step, index) => (
                <li className="how-step" key={step.title}>
                  <span className="how-step-number">0{index + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="get-involved-section" id="get-involved">
          <div className="get-involved-inner">
            <div className="section-heading-row section-heading-row-tight">
              <div>
                <p className="eyebrow eyebrow-dark">{locale === "ar" ? "شارك بطريقتك" : "Get involved"}</p>
                <h2 className="display-title section-title">
                  {locale === "ar" ? "ابدأ بخطوة واضحة." : "Start with a clear next step."}
                </h2>
              </div>
              <p className="section-lede">
                {locale === "ar"
                  ? "شارك اهتماماً أو فكرة، أو انشر فرصة يمكن للآخرين اكتشافها."
                  : "Share an interest or idea, or post an opportunity for others to discover."}
              </p>
            </div>
            <div className="get-involved-list">
              <Link className="get-involved-row" href={localizedPath(locale, "/shop-explore#submission-choice-shop-explore")}>
                <span className="get-involved-icon">+</span>
                <span>
                  <strong>{locale === "ar" ? "شارك اهتماماً أو فكرة" : "Share an interest or idea"}</strong>
                  <small>{locale === "ar" ? "أخبرنا بما تبحث عنه." : "Tell us what you are looking for."}</small>
                </span>
                <ArrowIcon direction="right" />
              </Link>
              <Link className="get-involved-row" href={localizedPath(locale, "/build-collaborate#submission-choice-build-collaborate")}>
                <span className="get-involved-icon">↗</span>
                <span>
                  <strong>{locale === "ar" ? "انشر فرصة" : "Post an opportunity"}</strong>
                  <small>{locale === "ar" ? "شارك منتجاً أو مورداً أو تعاوناً." : "Offer a product, resource or collaboration."}</small>
                </span>
                <ArrowIcon direction="right" />
              </Link>
            </div>
          </div>
        </section>

      </main>
    </PublicShell>
  );
}
