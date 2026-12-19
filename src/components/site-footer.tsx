import Link from "next/link";

import { getHomeCopy, localizedPath, type Locale } from "@/lib/content";
import { hasSupabasePublicEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export async function SiteFooter({ locale }: { locale: Locale }) {
  const copy = getHomeCopy(locale);
  let authenticated = false;
  if (hasSupabasePublicEnv()) {
    try {
      const supabase = await createClient();
      const { data } = await supabase.auth.getUser();
      authenticated = Boolean(data.user);
    } catch {
      authenticated = false;
    }
  }

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-intro">
          <Link className="brand brand-footer" href={localizedPath(locale, "/")}>
            <span aria-hidden="true" className="brand-mark">
              W
            </span>
            <span className="brand-wordmark">WASL360</span>
          </Link>
          <p>{copy.footer.description}</p>
        </div>
        <div className="footer-links">
          <div>
            <p className="footer-label">{copy.footer.explore}</p>
            <Link href={localizedPath(locale, "/shop-explore")}>{getHomeCopy(locale).sections["shop-explore"].title}</Link>
            <Link href={localizedPath(locale, "/learn-share")}>{getHomeCopy(locale).sections["learn-share"].title}</Link>
          </div>
          <div>
            <p className="footer-label">{copy.footer.community}</p>
            <Link href={localizedPath(locale, "/culture-community")}>{getHomeCopy(locale).sections["culture-community"].title}</Link>
            <Link href={localizedPath(locale, "/build-collaborate")}>{getHomeCopy(locale).sections["build-collaborate"].title}</Link>
          </div>
          {!authenticated ? <div>
            <p className="footer-label">{copy.footer.account}</p>
            <Link href={localizedPath(locale, "/sign-in")}>{copy.nav.signIn}</Link>
            <Link href={localizedPath(locale, "/create-account")}>{copy.invitation.primaryAction}</Link>
          </div> : null}
        </div>
      </div>
      <div className="footer-bottom">
        <p>{copy.footer.copyright}</p>
      </div>
    </footer>
  );
}
