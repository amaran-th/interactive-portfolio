import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const pretendard = localFont({
  src: "../../../node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2",
  variable: "--font-pretendard",
  weight: "45 920",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // og:image(app/opengraph-image.png — scripts/export-og.mjs로 생성)를 절대 주소로 내보낸다
  metadataBase: new URL("https://amaranth-portfolio.vercel.app"),
  title: {
    template: "%s | Interactive Portfolio",
    default: "Interactive Portfolio",
  },
  description: "인터랙티브 웹 개발 기록",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "송세연 포트폴리오",
    title: "송세연 · SW Developer",
    description:
      "AI로 반복 업무를 프로세스로 바꾸는 개발자 송세연의 포트폴리오",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`dark bg-gray-950 ${pretendard.variable} ${geistMono.variable}`}
    >
      <body className="antialiased bg-gray-950 text-white">{children}</body>
    </html>
  );
}
