import "server-only";

function normalizeOrigin(value: string | undefined): string | null {
  if (!value) {
    return null;
  }

  const candidate = value.includes("://") ? value : `https://${value}`;

  try {
    const url = new URL(candidate);

    if (
      url.protocol !== "https:" &&
      !(url.protocol === "http:" && url.hostname === "localhost")
    ) {
      return null;
    }

    return url.origin;
  } catch {
    return null;
  }
}

export function getConfiguredSiteOrigin(): string | null {
  return (
    normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL) ??
    normalizeOrigin(process.env.NEXT_PUBLIC_VERCEL_URL) ??
    normalizeOrigin(process.env.VERCEL_URL) ??
    (process.env.NODE_ENV === "development" ? "http://localhost:3000" : null)
  );
}
