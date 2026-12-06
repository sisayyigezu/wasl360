
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "WASL360 | Beyond the Festival",
    template: "%s | WASL360",
  },
  description:
    "Connecting visitor-generated value with lasting opportunities for Al Dhafra.",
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
