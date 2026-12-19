import type { User } from "@supabase/supabase-js";
import Link from "next/link";

import { signOut } from "@/app/auth/actions";
import {
  getHomeCopy,
  localizedPath,
  type Locale,
  type SectionId,
} from "@/lib/content";
import { hasSupabasePublicEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

type SiteHeaderProps = {
  locale: Locale;
  activeSection?: SectionId;
  currentPath?: string;
};

async function getAuthenticatedUser(): Promise<User | null> {
  if (!hasSupabasePublicEnv()) {
    return null;
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();
    return error ? null : data.user;
  } catch {
    return null;
  }
}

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

function SignOutForm({ locale }: { locale: Locale }) {
  const copy = getHomeCopy(locale);

  return (
    <form action={signOut}>
      <input name="locale" type="hidden" value={locale} />
      <button className="account-menu-button" type="submit">
        {copy.nav.signOut}
      </button>
    </form>
  );
}

function AccountLinks({ locale }: { locale: Locale }) {
  const copy = getHomeCopy(locale);

  return (
    <>
      <Link className="account-menu-link" href={localizedPath(locale, "/workspace")}>
        {copy.nav.workspace}
      </Link>
      <Link className="account-menu-link" href={localizedPath(locale, "/profile")}>
        {copy.nav.profile}
      </Link>
      <SignOutForm locale={locale} />
    </>
  );
}

export async function SiteHeader({ locale, activeSection, currentPath }: SiteHeaderProps) {
  const copy = getHomeCopy(locale);
  const user = await getAuthenticatedUser();
  const navItems = [
    { label: copy.nav.explore, href: "/shop-explore", section: "shop-explore" as const },
    { label: copy.nav.learn, href: "/learn-share", section: "learn-share" as const },
    { label: copy.nav.community, href: "/culture-community", section: "culture-community" as const },
    { label: copy.nav.opportunities, href: "/build-collaborate", section: "build-collaborate" as const },
  ];
  const alternateLocale: Locale = locale === "en" ? "ar" : "en";
  const alternateHref =
    currentPath
      ? localizedPath(alternateLocale, currentPath)
      : activeSection === undefined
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
          {user ? (
            <details className="header-account-menu">
              <summary className="header-account-link">
                {copy.nav.account}
                <span aria-hidden="true">⌄</span>
              </summary>
              <div className="account-menu-panel">
                <AccountLinks locale={locale} />
              </div>
            </details>
          ) : (
            <div className="header-guest-actions">
              <Link className="header-account-link" href={localizedPath(locale, "/sign-in")}>
                {copy.nav.signIn}
              </Link>
              <Link className="header-account-link header-account-link-primary" href={localizedPath(locale, "/create-account")}>
                {copy.nav.createAccount}
              </Link>
            </div>
          )}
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
              {user ? (
                <details className="mobile-account-menu">
                  <summary className="mobile-account-link">{copy.nav.account}</summary>
                  <div className="mobile-account-panel">
                    <AccountLinks locale={locale} />
                  </div>
                </details>
              ) : (
                <>
                  <Link className="mobile-account-link" href={localizedPath(locale, "/sign-in")}>
                    {copy.nav.signIn}
                  </Link>
                  <Link className="mobile-account-link" href={localizedPath(locale, "/create-account")}>
                    {copy.nav.createAccount}
                  </Link>
                </>
              )}
            </nav>
          </div>
        </details>
      </div>
    </header>
  );
}
