import Link from "next/link";

import { ArrowIcon, SectionIcon } from "@/components/section-icon";
import { OpportunityFeed } from "@/components/opportunity-feed";
import { PublicShell } from "@/components/public-shell";
import { SubmissionChooser } from "@/components/submission-chooser";
import { localizedPath, type Locale, type SectionContent } from "@/lib/content";
import { getPublishedOpportunities } from "@/lib/opportunities/data";

const actionCopy = {
  en: {
    "shop-explore": ["Find local products", "Express purchasing interest", "Post a product or service"],
    "learn-share": ["Explore learning resources", "Share an experience", "Ask a question"],
    "culture-community": ["Explore activities", "Share a story", "Suggest an activity"],
    "build-collaborate": ["Find collaborators", "Explore business support", "Post an opportunity"],
  },
  ar: {
    "shop-explore": ["العثور على المنتجات المحلية", "التعبير عن اهتمام بالشراء", "نشر منتج أو خدمة"],
    "learn-share": ["استكشاف موارد التعلم", "مشاركة تجربة", "طرح سؤال"],
    "culture-community": ["استكشاف الأنشطة", "مشاركة قصة", "اقتراح نشاط"],
    "build-collaborate": ["العثور على شركاء", "استكشاف دعم الأعمال", "نشر فرصة"],
  },
} as const;

export async function PublicSectionPage({ locale, section, initialSubmissionMode }: { locale: Locale; section: SectionContent; initialSubmissionMode?: "signal" | "opportunity" }) {
  const opportunityFeed = await getPublishedOpportunities(section.id, locale);
  const isArabic = locale === "ar";
  const actions = actionCopy[locale][section.id];
  return (
    <PublicShell activeSection={section.id} locale={locale}>
      <main>
        <section className={`section-hero section-hero-${section.id}`}>
          <div className="section-hero-inner section-hero-inner-compact">
            <div className="section-hero-copy">
              <Link className="back-link" href={localizedPath(locale, "/")}>{isArabic ? "العودة إلى الصفحة الرئيسية" : "Back to homepage"}</Link>
              <p className="eyebrow eyebrow-dark">{section.kicker}</p>
              <h1 className="display-title section-hero-title">{section.title}</h1>
              <p className="section-hero-description">{section.description}</p>
              <div className="section-hero-actions">
                <a className="button button-dark" href={`#opportunities-${section.id}`}>{actions[0]}<ArrowIcon direction="right" /></a>
                <a className="text-link text-link-dark" href={`#submission-choice-${section.id}`}>{actions[1]}<ArrowIcon /></a>
              </div>
            </div>
            <div className="section-hero-signpost section-hero-signpost-compact"><SectionIcon name={section.id} /><span>{section.intro}</span></div>
          </div>
        </section>
        <OpportunityFeed data={opportunityFeed} locale={locale} section={section.id} />
        <SubmissionChooser configured={opportunityFeed.configured && opportunityFeed.ready} initialMode={initialSubmissionMode} locale={locale} section={section.id} />
      </main>
    </PublicShell>
  );
}
