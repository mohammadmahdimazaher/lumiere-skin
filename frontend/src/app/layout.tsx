import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "LUMIÈRE SKIN | آیین مراقبت از پوست", description: "فروشگاه تخصصی مراقبت پوست؛ انتخاب آگاهانه برای روتین پوستی شما." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="fa" dir="rtl"><body>{children}</body></html>; }
