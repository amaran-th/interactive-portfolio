// PDF 포트폴리오(`/pdf`)를 public/portfolio.pdf로 내보낸다 — `/pdf`의 '내려받기' 버튼이 이 파일을 준다.
// 덱 내용(data.ts)을 바꾸면 다시 만든다. 먼저 포트폴리오 앱을 띄운 뒤 실행한다.
//   npm run pdf -w apps/portfolio                         # http://localhost:3000
//   npm run pdf -w apps/portfolio -- http://localhost:3200
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const out = fileURLToPath(new URL("../public/portfolio.pdf", import.meta.url));

const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1100, height: 800 },
  });
  const res = await page.goto(`${base}/pdf`, { waitUntil: "networkidle" });
  if (!res?.ok()) throw new Error(`${base}/pdf 응답 ${res?.status()}`);
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMedia({ media: "print" });
  const slides = await page.locator("[data-deck-slide]").count();
  await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
  console.log(`${slides}장 → ${out}`);
} finally {
  await browser.close();
}
