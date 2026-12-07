// 밤티 면접 시뮬레이션의 화면 언어(한국어·일본어).
// 한 페이지는 언어 하나로만 그리므로(/bamti-interview, /bamti-interview/ja) 맨 위 컴포넌트가
// 렌더할 때 정한 언어를 모듈 변수에 두고, 문구는 tr(한국어, 일본어)로 고른다.

export type Lang = "ko" | "ja";

let current: Lang = "ko";

export function setLang(lang: Lang) {
  current = lang;
}

export function getLang(): Lang {
  return current;
}

/** 지금 언어에 맞는 문구 */
export function tr<T>(ko: T, ja: T): T {
  return current === "ja" ? ja : ko;
}
