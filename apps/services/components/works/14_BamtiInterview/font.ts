import { Black_Han_Sans, Dela_Gothic_One } from "next/font/google";

/** 마트 포장지 같은 굵은 제목 글꼴(OFL). next/font가 빌드 때 받아 이 사이트에서 직접 서빙한다 */
export const blackHan = Black_Han_Sans({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bamti",
  display: "swap",
});


/** 일본어판 제목 글꼴(OFL) — 숫자·영문은 Black Han Sans로 두고, 없는 가나·한자를 같은 굵은 느낌으로 채운다 */
export const delaGothic = Dela_Gothic_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bamti-ja",
  display: "swap",
  preload: false,
});
