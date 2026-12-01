import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // PDF 포트폴리오를 바로 열거나 뷰어에서 저장할 때도 파일명이 '송세연_SW개발자.pdf'가 되게 한다
  // (/pdf의 '내려받기' 버튼은 a[download]로 같은 이름을 준다)
  async headers() {
    return [
      {
        source: "/portfolio.pdf",
        headers: [
          {
            key: "Content-Disposition",
            value: `inline; filename="portfolio.pdf"; filename*=UTF-8''%EC%86%A1%EC%84%B8%EC%97%B0_SW%EA%B0%9C%EB%B0%9C%EC%9E%90.pdf`,
          },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.svg": {
        loaders: ["@svgr/webpack"],
        as: "*.js",
      },
    },
  },
};

export default nextConfig;
