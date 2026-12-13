import { redirect } from "next/navigation";

import { getAccountCopy } from "@/lib/account-content";
import { localizedPath, type Locale } from "@/lib/content";
import { getModerationData } from "@/lib/opportunities/data";
import { getOpportunityCopy } from "@/lib/opportunities/content";
import { ModerationDemandActions, ModerationOpportunityActions } from "@/components/moderation-actions";
import { PublicShell } from "@/components/public-shell";

function MessagePage({ locale, message }: { locale: Locale; message: string }) {
  return (
    <PublicShell locale={locale}>
      <main className="account-page">
        <section className="account-card" aria-labelledby="moderation-title">
          <p className="eyebrow eyebrow-dark">
            {locale === "ar" ? "إشراف WASL360" : "WASL360 moderation"}
          </p>
          <h1 className="display-title account-title" id="moderation-title">
            {message}
          </h1>
        </section>
      </main>
    </PublicShell>
  );
}

export async function ModerationPage({ locale }: { locale: Locale }) {
  const data = await getModerationData();
  const copy = getOpportunityCopy(locale);

  if (!data.configured) {
    return <MessagePage locale={locale} message={getAccountCopy(locale).status.notConfigured} />;
  }

  if (!data.authenticated) {
    redirect(`${localizedPath(locale, "/sign-in")}?next=${encodeURIComponent(localizedPath(locale, "/moderation"))}`);
  }

  if (!data.authorized) {
    return <MessagePage locale={locale} message={copy.status.moderatorRequired} />;
  }

  return (
    <PublicShell locale={locale}>
      <main className="account-page account-page-stack">
        <section className="workspace-card moderation-dashboard" aria-labelledby="moderation-title">
          <p className="eyebrow eyebrow-dark">
            {locale === "ar" ? "إشراف WASL360" : "WASL360 moderation"}
          </p>
          <h1 className="display-title account-title" id="moderation-title">
            {locale === "ar" ? "راجع قبل النشر." : "Review before publication."}
          </h1>
          <p className="account-lede">
            {locale === "ar"
              ? "لا تظهر للجمهور إلا السجلات الموثقة. أضف مصدراً وحافظ على وضوح مسار المراجعة."
              : "Only verified records are visible to the public. Add a source and keep the review trail explicit."}
          </p>
          {!data.ready ? <p className="account-alert" role="alert">{copy.status.migrationMissing}</p> : null}

          <section className="workspace-section" aria-labelledby="moderation-opportunities-title">
            <div className="workspace-section-heading">
              <p className="panel-label">{copy.feed.eyebrow}</p>
              <h2 id="moderation-opportunities-title">
                {locale === "ar" ? "الفرص قيد المراجعة" : "Pending opportunities"}
              </h2>
            </div>
            {data.opportunities.length === 0 ? (
              <p className="workspace-empty">
                {locale === "ar" ? "لا توجد فرص بانتظار المراجعة." : "No opportunity submissions are awaiting review."}
              </p>
            ) : (
              <div className="workspace-record-list">
                {data.opportunities.map((item) => (
                  <article className="workspace-record workspace-record-row" key={item.id}>
                    <div>
                      <p className="record-kind">{copy.labels.opportunityKinds[item.recordKind]}</p>
                      <h3>{item.title}</h3>
                      <p>{item.summary}</p>
                      {item.description ? <p>{item.description}</p> : null}
                    </div>
                    <ModerationOpportunityActions
                      id={item.id}
                      locale={locale}
                      sourceLabel={item.sourceLabel}
                      sourceUrl={item.sourceUrl}
                    />
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="workspace-section" aria-labelledby="moderation-signals-title">
            <div className="workspace-section-heading">
              <p className="panel-label">{copy.workspace.demands}</p>
              <h2 id="moderation-signals-title">
                {locale === "ar" ? "الإشارات قيد المراجعة" : "Pending signals"}
              </h2>
            </div>
            {data.demands.length === 0 ? (
              <p className="workspace-empty">
                {locale === "ar" ? "لا توجد إشارات بانتظار المراجعة." : "No demand signals are awaiting review."}
              </p>
            ) : (
              <div className="workspace-record-list">
                {data.demands.map((item) => (
                  <article className="workspace-record workspace-record-row" key={item.id}>
                    <div>
                      <p className="record-kind">{copy.labels.signalKinds[item.signalKind]}</p>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                      <p className="workspace-status">
                        {locale === "ar" ? "الموافقة على التواصل: " : "Consent to contact: "}
                        {item.consentToContact ? (locale === "ar" ? "نعم" : "Yes") : locale === "ar" ? "لا" : "No"}
                      </p>
                    </div>
                    <ModerationDemandActions id={item.id} locale={locale} />
                  </article>
                ))}
              </div>
            )}
          </section>
        </section>
      </main>
    </PublicShell>
  );
}
