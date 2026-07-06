import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "خطوة | أناقة تبدأ من خطواتك",
  description:
    "منصة لبيع الأحذية الفاخرة للرجال والنساء في الجزائر مع تصميم عصري وتجربة تسوق premium.",
  keywords: ["أحذية فاخرة", "أحذية رجال", "أحذية نساء", "الجزائر", "خطوة"],
  openGraph: {
    title: "خطوة | أناقة تبدأ من خطواتك",
    description:
      "اكتشف مجموعتنا الجديدة من الأحذية الفاخرة بأعلى جودة وراحة في الجزائر.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-black text-stone-100">{children}</body>
    </html>
  );
}
