import type { ReactNode } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "اكتشف المزيد من الظفرة",
  description:
    "استكشف الأعمال المحلية والتجارب والفرص التي تهمك في الظفرة.",
};

export default function ArabicLayout({ children }: { children: ReactNode }) {
  return (
    <div dir="rtl" lang="ar">
      {children}
    </div>
  );
}
