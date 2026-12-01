import type { NextConfig } from "next";

const PORTFOLIO_ORIGINS = [
  "https://amaranth-portfolio.vercel.app",
  "http://localhost:3000",
  ...(process.env.EXTRA_FRAME_ANCESTORS?.split(/\s+/).filter(Boolean) ?? []),
];

// 어느 사이트에서나 iframe으로 넣을 수 있는 서비스 — 공모전 출품작(네모네모빔)
const EMBED_ANYWHERE = ["/nemo-nemo-beam"];

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.svg": {
        loaders: ["@svgr/webpack"],
        as: "*.js",
      },
    },
  },
  // 팔레트 추출기는 색상 추출기(/color-picker)로 합쳤다
  async redirects() {
    return [
      {
        source: "/palette-extractor",
        destination: "/color-picker",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: `frame-ancestors 'self' ${PORTFOLIO_ORIGINS.join(" ")}`,
          },
        ],
      },
      // 같은 헤더 키는 뒤 규칙이 앞 규칙을 덮는다
      ...EMBED_ANYWHERE.map((source) => ({
        source,
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors *" },
        ],
      })),
    ];
  },
};

export default nextConfig;
