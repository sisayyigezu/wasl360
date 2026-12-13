import Link from "next/link";

import {
  getHomeCopy,
  localizedPath,
  type Locale,
  type SectionId,
} from "@/lib/content";

type SiteHeaderProps = {
  locale: Locale;
  activeSection?: SectionId;
};

function Brand({ locale }: { locale: Locale }) {
  return (
    <Link className="brand" href={localizedPath(locale, "/")}>
      <span aria-hidden="true" className="brand-mark">
        W
      </span>
      <span className="brand-wordmark">WASL360</span>
    </Link>
  );
}

export function SiteHeader({ locale, activeSection }: SiteHeaderProps) {
  const copy = getHomeCopy(locale);
  const navItems = [
    { label: copy.nav.explore, href: "/shop-explore", section: "shop-explore" as const },
    { label: copy.nav.community, href: "/culture-community", section: "culture-community" as const },
    { label: copy.nav.opportunities, href: "/build-collaborate", section: "build-collaborate" as const },
  ];
  const alternateLocale: Locale = locale === "en" ? "ar" : "en";
  const alternateHref =
    activeSection === undefined
      ? localizedPath(alternateLocale, "/")
      : localizedPath(alternateLocale, `/${activeSection}`);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Brand locale={locale} />

        <nav aria-label="Primary navigation" className="desktop-nav">
          {navItems.map((item) => (
            <Link
              aria-current={activeSection === item.section ? "page" : undefined}
              className={activeSection === item.section ? "nav-link nav-link-active" : "nav-link"}
              href={localizedPath(locale, item.href)}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="desktop-actions">
          <Link className="language-link" href={alternateHref} lang={alternateLocale}>
            {copy.nav.language}
          </Link>
          <Link className="header-account-link" href={localizedPath(locale, "/sign-in")}>
            {copy.nav.signIn}
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <details className="mobile-menu">
          <summary aria-label={copy.nav.menu}>
            <span className="menu-lines" aria-hidden="true">
              <span />
              <span />
            </span>
            <span className="sr-only">{copy.nav.menu}</span>
          </summary>
          <div className="mobile-menu-panel">
            <nav aria-label="Mobile navigation">
              {navItems.map((item) => (
                <Link
                  aria-current={activeSection === item.section ? "page" : undefined}
                  className="mobile-nav-link"
                  href={localizedPath(locale, item.href)}
                  key={item.href}
                >
                  {item.label}
                </Link>
              ))}
              <div className="mobile-menu-divider" />
              <Link className="mobile-nav-link" href={alternateHref} lang={alternateLocale}>
                {copy.nav.language}
              </Link>
              <Link className="mobile-account-link" href={localizedPath(locale, "/sign-in")}>
                {copy.nav.signIn}
                <span aria-hidden="true">↗</span>
              </Link>
            </nav>
          </div>
        </details>
      </div>
    </header>
  );
}
