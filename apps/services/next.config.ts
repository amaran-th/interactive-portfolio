import type { NextConfig } from "next";

// iframe 삽입 제한(frame-ancestors)을 두지 않는다 — 어느 사이트에서나 넣을 수 있다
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
};

export default nextConfig;
