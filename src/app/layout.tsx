import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const vazirmatn = localFont({
  src: "./fonts/vazirmatn-variable.woff2",
  variable: "--font-vazirmatn",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "آیرون‌من — مارک ۸۵ | مهندسی‌شده توسط مهدیار کوشکی",
  description:
    "تجربه تعاملی زره نانوتکنولوژی آیرون‌من، زرادخانه صنایع استارک، تله‌متری راکتور قوسی و نوآوری‌های فناورانه، مهندسی‌شده توسط مهدیار کوشکی.",
  keywords: [
    "آیرون‌من",
    "تونی استارک",
    "مهدیار کوشکی",
    "صنایع استارک",
    "مارک ۸۵",
    "زره نانوتکنولوژی",
    "Next.js",
  ],
  authors: [{ name: "مهدیار کوشکی" }],
  creator: "مهدیار کوشکی",
  openGraph: {
    title: "آیرون‌من — مارک ۸۵ | مهندسی‌شده توسط مهدیار کوشکی",
    description:
      "تجربه تعاملی زره نانوتکنولوژی آیرون‌من، زرادخانه صنایع استارک و تله‌متری راکتور قوسی.",
    siteName: "صنایع استارک — مهدیار کوشکی",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} h-full antialiased`}
    >
      <body className="relative min-h-full bg-background text-foreground grain">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
