// 링크 미리보기 이미지(og:image)를 app/opengraph-image.png로 만든다 — Next가 이 파일을 모든 페이지의 og:image로 붙인다.
// 메인과 같은 터콰이즈 바닷속(수면 빛·빛줄기·기포·해파리) 위에 이름·역할·헤드라인·프로젝트 묶음을 얹는다.
// 문구는 data.ts의 PROFILE·PROJECT_GROUPS에서 읽으니, 바꾸면 다시 만든다. 서버를 띄울 필요는 없다.
//   npm run og -w apps/portfolio
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { PROFILE, PROJECT_GROUPS } from "../app/_home/data.ts";

const W = 1200;
const H = 630;
const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const out = here("../app/opengraph-image.png");
const font = readFileSync(
  here(
    "../../../node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2",
  ),
).toString("base64");
const jelly = `data:image/svg+xml;base64,${readFileSync(here("../public/jellyfish.svg")).toString("base64")}`;

const esc = (s) =>
  s.replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );

/** [left px, 너비 px, 기울기 deg, 진하기] */
const RAYS = [
  [70, 110, 18, 0.9],
  [250, 170, 12, 0.7],
  [470, 90, 8, 0.8],
  [690, 200, 4, 0.75],
  [930, 120, -2, 0.85],
  [1090, 150, -6, 0.6],
];
/** [left px, top px, 지름 px] */
const BUBBLES = [
  [904, 470, 30],
  [812, 456, 14],
  [700, 590, 18],
  [1010, 560, 26],
  [1120, 300, 12],
  [1150, 520, 20],
  [960, 96, 10],
  [640, 120, 8],
  [560, 548, 12],
  [1040, 236, 16],
];
/** [left px, top px, 지름 px] */
const MOTES = [
  [120, 470, 3],
  [330, 560, 2],
  [520, 410, 3],
  [610, 270, 2],
  [880, 400, 3],
  [990, 150, 2],
  [1080, 420, 3],
  [1160, 120, 2],
  [430, 90, 2],
  [760, 340, 2],
];
/** [left px, top px, 크기 px, 회전 deg, 투명도] */
const JELLIES = [
  [856, 118, 236, -12, 1],
  [1052, 400, 104, 14, 0.92],
  [792, 404, 62, -20, 0.8],
];

const [line1, line2] = PROFILE.headline.split("\n");

const html = `<!doctype html><html lang="ko"><head><meta charset="utf-8"><style>
@font-face { font-family: Pretendard; src: url(data:font/woff2;base64,${font}) format("woff2"); font-weight: 45 920; }
* { margin: 0; box-sizing: border-box; }
html, body { width: ${W}px; height: ${H}px; }
body {
  position: relative; overflow: hidden; font-family: Pretendard, sans-serif; color: #fff;
  background: linear-gradient(180deg, #14acc1 0%, #0f9db3 36%, #0b8ca4 70%, #077a92 100%);
  -webkit-font-smoothing: antialiased;
}
.surface {
  position: absolute; inset: 0 -10% auto; height: 300px;
  background:
    radial-gradient(60% 120px at 22% 0, rgb(235 255 255 / 0.36), transparent),
    radial-gradient(45% 110px at 72% 0, rgb(225 255 255 / 0.28), transparent),
    linear-gradient(180deg, rgb(220 255 255 / 0.18), transparent);
}
.ray {
  position: absolute; top: -80px; height: 820px; transform-origin: 50% 0;
  background: linear-gradient(180deg, rgb(240 255 255 / 0.22), rgb(220 255 255 / 0.07) 45%, transparent);
  filter: blur(14px);
}
.bubble {
  position: absolute; border-radius: 50%;
  border: 1.5px solid rgb(235 255 255 / 0.32);
  background: radial-gradient(circle at 32% 30%, rgb(255 255 255 / 0.42), rgb(225 255 255 / 0.06) 55%, transparent 70%);
}
.mote { position: absolute; border-radius: 50%; background: rgb(235 255 255 / 0.4); }
.jelly { position: absolute; filter: drop-shadow(0 10px 18px rgb(0 48 62 / 0.28)); }
.content {
  position: absolute; left: 84px; top: 82px; bottom: 76px; width: 760px;
  display: flex; flex-direction: column; text-shadow: 0 1px 3px rgb(0 56 70 / 0.35);
}
.eyebrow { font-size: 19px; font-weight: 600; letter-spacing: 0.34em; color: #c8f3f5; }
.who { margin-top: 18px; font-size: 30px; font-weight: 700; color: #effcfd; letter-spacing: -0.01em; }
.who span { font-weight: 500; color: #c8f3f5; }
h1 {
  margin-top: 26px; font-size: 76px; font-weight: 800; line-height: 1.16; letter-spacing: -0.025em;
  text-shadow: 0 2px 8px rgb(0 56 70 / 0.32);
}
.chips { margin-top: auto; display: flex; flex-wrap: wrap; gap: 12px; }
.chip {
  padding: 11px 20px; border-radius: 999px; font-size: 21px; font-weight: 600; color: #e9fbfc;
  background: rgb(2 58 72 / 0.34); border: 1px solid rgb(225 255 255 / 0.22); text-shadow: none;
}
</style></head><body>
<div class="surface"></div>
${RAYS.map(([l, w, a, o]) => `<div class="ray" style="left:${l}px;width:${w}px;transform:rotate(${a}deg);opacity:${o}"></div>`).join("")}
${MOTES.map(([l, t, d]) => `<div class="mote" style="left:${l}px;top:${t}px;width:${d}px;height:${d}px"></div>`).join("")}
${BUBBLES.map(([l, t, d]) => `<div class="bubble" style="left:${l}px;top:${t}px;width:${d}px;height:${d}px"></div>`).join("")}
${JELLIES.map(([l, t, s, r, o]) => `<img class="jelly" src="${jelly}" alt="" style="left:${l}px;top:${t}px;width:${s}px;height:${s}px;transform:rotate(${r}deg);opacity:${o}">`).join("")}
<main class="content">
  <p class="eyebrow">PORTFOLIO</p>
  <p class="who">${esc(PROFILE.name)} <span>· ${esc(PROFILE.role)}</span></p>
  <h1>${esc(line1)}<br>${esc(line2 ?? "")}</h1>
  <div class="chips">${PROJECT_GROUPS.map((g) => `<span class="chip">${esc(g.title)}</span>`).join("")}</div>
</main>
</body></html>`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  await page.setContent(html, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  writeFileSync(out, await page.screenshot({ type: "png" }));
  console.log(`${W}×${H} → ${out}`);
} finally {
  await browser.close();
}
