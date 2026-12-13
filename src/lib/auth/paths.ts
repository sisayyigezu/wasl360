export function getSafeNextPath(
  value: unknown,
  fallback: string,
): string {
  if (typeof value !== "string") {
    return fallback;
  }

  const path = value.trim();

  if (
    !path.startsWith("/") ||
    path.startsWith("//") ||
    path.includes("\\") ||
    path.includes("\r") ||
    path.includes("\n")
  ) {
    return fallback;
  }

  return path;
}

export function getLocaleFromPath(path: string): "en" | "ar" {
  return path === "/ar" || path.startsWith("/ar/") ? "ar" : "en";
}
