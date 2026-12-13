
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Discover more of Al Dhafra | WASL360",
    template: "%s | WASL360",
  },
  description:
    "Explore local businesses, discover new experiences, meet people and find opportunities that matter to you in Al Dhafra.",
  applicationName: "WASL360",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
