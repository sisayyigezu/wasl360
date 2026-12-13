import type { Locale } from "@/lib/content";

export const profileCategoryValues = [
  "visitor",
  "resident",
  "business_owner",
  "artisan",
  "student",
  "professional",
  "organization_representative",
] as const;

export type ProfileCategory = (typeof profileCategoryValues)[number];

export const profileCategoryLabels = {
  en: {
    visitor: "Visitor",
    resident: "Resident",
    business_owner: "Business owner",
    artisan: "Artisan",
    student: "Student",
    professional: "Professional",
    organization_representative: "Organization representative",
  },
  ar: {
    visitor: "زائر",
    resident: "مقيم",
    business_owner: "صاحب عمل",
    artisan: "حرفي",
    student: "طالب",
    professional: "متخصص",
    organization_representative: "ممثل منظمة",
  },
} satisfies Record<Locale, Record<ProfileCategory, string>>;

export const maxProfileInterests = 12;

export function normalizeInterests(input: string): string[] {
  return Array.from(
    new Set(
      input
        .split(",")
        .map((interest) => interest.trim().toLowerCase())
        .filter(Boolean),
    ),
  ).slice(0, maxProfileInterests);
}

export function isValidInterest(interest: string): boolean {
  return /^[\p{L}\p{N}][\p{L}\p{N}\s&'_-]{0,79}$/u.test(interest);
}
