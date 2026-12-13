import Link from "next/link";

import {
  getHomeCopy,
  localizedPath,
  type Locale,
  type SectionContent,
} from "@/lib/content";
import { ArrowIcon, SectionIcon } from "@/components/section-icon";
import { OpportunityFeed } from "@/components/opportunity-feed";
import { PublicShell } from "@/components/public-shell";
import { SubmissionForm } from "@/components/submission-form";
import { getPublishedOpportunities } from "@/lib/opportunities/data";

export async function PublicSectionPage({
  locale,
  section,
}: {
  locale: Locale;
  section: SectionContent;
}) {
  const copy = getHomeCopy(locale);
  const alternateSectionId = section.id === "shop-explore" ? "learn-share" : "shop-explore";
  const opportunityFeed = await getPublishedOpportunities(section.id);

  return (
    <PublicShell activeSection={section.id} locale={locale}>
      <main>
        <section className={`section-hero section-hero-${section.id}`}>
          <div className="section-hero-inner">
            <div className="section-hero-copy">
              <Link className="back-link" href={localizedPath(locale, "/")}>
                <span aria-hidden="true">←</span>
                {locale === "ar" ? "العودة إلى الصفحة الرئيسية" : "Back to homepage"}
              </Link>
              <p className="eyebrow eyebrow-dark">{section.kicker}</p>
              <h1 className="display-title section-hero-title">{section.title}</h1>
              <p className="section-hero-description">{section.description}</p>
              <p className="section-hero-note">
                {locale === "ar" ? "تصفّح عام · لا حاجة إلى حساب" : "Public browsing · No account needed"}
              </p>
            </div>
            <div className="section-hero-signpost">
              <div className="signpost-icon">
                <SectionIcon name={section.id} />
              </div>
              <p className="signpost-label">{section.englishTitle}</p>
              <p className="signpost-body">{section.intro}</p>
              <a className="signpost-scroll" href="#section-path">
                {locale === "ar" ? "تابع القراءة" : "Keep reading"}
                <ArrowIcon direction="right" />
              </a>
            </div>
          </div>
        </section>

        <section className="section-block section-block-first" id="section-path">
          <div className="section-heading-row section-heading-row-tight">
            <div>
              <p className="eyebrow eyebrow-dark">
                {locale === "ar" ? "ما الذي يتيحه هذا المسار" : "What this path makes possible"}
              </p>
              <h2 className="display-title section-title">
                {locale === "ar" ? "خطوة واضحة تبدأ من اهتمام حقيقي." : "A clear next step starts with a real interest."}
              </h2>
            </div>
            <p className="section-lede">{section.intro}</p>
          </div>

          <div className="highlight-grid">
            {section.highlights.map((highlight, index) => (
              <article className="highlight-card" key={highlight.title}>
                <span className="highlight-index">0{index + 1}</span>
                <h3>{highlight.title}</h3>
                <p>{highlight.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="process-section">
          <div className="process-inner">
            <div className="process-intro">
              <p className="eyebrow eyebrow-light">
                {locale === "ar" ? "طريقة عملية" : "A practical rhythm"}
              </p>
              <h2 className="display-title process-title">
                {locale === "ar" ? "من الفضول إلى الاستمرار." : "From curiosity to continuity."}
              </h2>
            </div>
            <ol className="process-list">
              {section.steps.map((step, index) => (
                <li className="process-item" key={step.title}>
                  <span className="process-number">0{index + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <OpportunityFeed data={opportunityFeed} locale={locale} section={section.id} />

        <section className="submission-block section-block" aria-label={section.englishTitle}>
          <div className="section-heading-row section-heading-row-tight">
            <div>
              <p className="eyebrow eyebrow-dark">
                {locale === "ar" ? "مشاركة قابلة للمراجعة" : "A reviewable contribution"}
              </p>
              <h2 className="display-title section-title">
                {locale === "ar"
                  ? "حوّل الاهتمام إلى إشارة يمكن استخدامها."
                  : "Turn interest into a signal someone can use."}
              </h2>
            </div>
            <p className="section-lede">
              {locale === "ar"
                ? "تحتاج المشاركة إلى حساب، وتبقى منفصلة عن السجلات الموثقة حتى يراجعها مشرف مخوّل."
                : "Sharing requires an account, and remains separate from verified records until an authorized moderator reviews it."}
            </p>
          </div>
          <div className="submission-grid">
            <SubmissionForm
              configured={opportunityFeed.configured && opportunityFeed.ready}
              locale={locale}
              mode="signal"
              section={section.id}
            />
            <SubmissionForm
              configured={opportunityFeed.configured && opportunityFeed.ready}
              locale={locale}
              mode="opportunity"
              section={section.id}
            />
          </div>
        </section>

        <section className="section-closing">
          <div className="section-closing-inner">
            <p className="eyebrow eyebrow-dark">{section.englishTitle}</p>
            <h2 className="display-title closing-title">{section.closingTitle}</h2>
            <p className="closing-body">{section.closingBody}</p>
            <div className="closing-actions">
              <Link className="button button-dark" href={localizedPath(locale, "/")}>
                {copy.hero.secondaryAction}
                <ArrowIcon direction="right" />
              </Link>
              <Link className="text-link text-link-dark" href={localizedPath(locale, `/${alternateSectionId}`)}>
                {locale === "ar" ? "استكشف مساراً آخر" : "Explore another path"}
                <ArrowIcon />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </PublicShell>
  );
}
