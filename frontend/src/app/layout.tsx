import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "LUMIÈRE SKIN | آیین مراقبت از پوست",
    template: "%s | LUMIÈRE SKIN",
  },
  description:
    "در LUMIÈRE SKIN با محصولات نمونه مراقبت از پوست، تجربه‌ای آگاهانه و مینیمال از انتخاب روتین پوستی داشته باشید.",
  applicationName: "LUMIÈRE SKIN",
  keywords: ["مراقبت پوست", "روتین پوستی", "محصولات مراقبت پوست", "LUMIÈRE SKIN"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "LUMIÈRE SKIN",
    title: "LUMIÈRE SKIN | آیین مراقبت از پوست",
    description: "زیبایی در سادگی، مراقبت در آگاهی.",
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "LUMIÈRE SKIN | آیین مراقبت از پوست",
    description: "زیبایی در سادگی، مراقبت در آگاهی.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
