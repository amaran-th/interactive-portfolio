import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import AdSenseLoader from "./_components/AdSenseLoader";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";

// GA4 측정 ID(G-XXXX). 비어 있으면 GA 스크립트를 넣지 않는다.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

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
  metadataBase: new URL("https://lans-project.vercel.app"),
  title: {
    template: "%s",
    default: "브라우저에서 바로 쓰는 작은 서비스 모음",
  },
  description: "브라우저에서 바로 쓰는 작은 서비스 모음",
  verification: {
    google: "GYxbiNXZ79bcXCmZMoBUWuI9DTE4nXL-6tk3bY5aDeU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`bg-shade ${pretendard.variable} ${geistMono.variable}`}
    >
      <body className="antialiased bg-shade text-ink">
        <AdSenseLoader />
        {children}
        <Analytics />
      </body>
      {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
    </html>
  );
}
