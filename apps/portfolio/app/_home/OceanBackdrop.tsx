import type { CSSProperties } from "react";

/**
 * 메인 배경 — 맑은 바닷속. 스타일·애니메이션은 `globals.css`의 `.ocean-*`.
 * 수면 빛과 빛줄기는 페이지 맨 위에 붙고, 기포·부유물은 화면에 고정돼 스크롤해도 계속 보인다.
 * 값은 고정 배열이라 서버·클라이언트 결과가 같다. 동작 줄이기 설정이면 움직임을 멈춘다.
 */

type Vars = CSSProperties & Record<`--${string}`, string>;

/** [left %, 너비 px, 길이 px, 기울기 deg, 주기 s, 지연 s] */
const RAYS: [number, number, number, number, number, number][] = [
  [6, 90, 900, 18, 13, 0],
  [19, 150, 1150, 12, 16, -4],
  [34, 70, 820, 9, 11, -7],
  [52, 180, 1250, 6, 18, -2],
  [68, 80, 950, 2, 14, -9],
  [83, 130, 1100, -4, 17, -5],
];

/** [left %, 지름 px, 주기 s, 지연 s, 좌우 흔들림 px] */
const BUBBLES: [number, number, number, number, number][] = [
  [4, 8, 19, -3, 10],
  [11, 5, 15, -11, -8],
  [17, 12, 24, -6, 14],
  [26, 6, 17, -14, -10],
  [37, 9, 21, -1, 12],
  [45, 4, 14, -9, -6],
  [58, 10, 23, -17, 16],
  [64, 6, 16, -5, -12],
  [73, 14, 27, -12, 18],
  [79, 5, 15, -2, -8],
  [86, 8, 20, -15, 10],
  [93, 6, 18, -8, -10],
];

/** [left %, top %, 지름 px, 주기 s, 지연 s, dx px, dy px] */
const MOTES: [number, number, number, number, number, number, number][] = [
  [8, 22, 2, 28, -4, 18, -26],
  [15, 64, 1.5, 34, -12, -14, -20],
  [23, 41, 2.5, 31, -7, 22, -30],
  [31, 83, 1.5, 26, -18, -16, -22],
  [42, 17, 2, 36, -2, 12, -34],
  [49, 56, 1.5, 29, -21, -20, -18],
  [57, 31, 2.5, 33, -9, 16, -28],
  [66, 76, 2, 27, -15, -12, -24],
  [74, 46, 1.5, 38, -6, 20, -32],
  [82, 12, 2, 30, -24, -18, -20],
  [89, 61, 2.5, 35, -11, 14, -26],
  [95, 35, 1.5, 32, -3, -10, -30],
];

export default function OceanBackdrop() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[1400px] overflow-hidden"
      >
        <div className="ocean-surface" />
        {RAYS.map(([left, width, height, angle, dur, delay]) => (
          <span
            key={left}
            className="ocean-ray"
            style={
              {
                left: `${left}%`,
                width,
                height,
                "--angle": `${angle}deg`,
                "--dur": `${dur}s`,
                "--delay": `${delay}s`,
              } as Vars
            }
          />
        ))}
      </div>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        {MOTES.map(([left, top, size, dur, delay, dx, dy]) => (
          <span
            key={`m${left}`}
            className="ocean-mote"
            style={
              {
                left: `${left}%`,
                top: `${top}%`,
                width: size,
                height: size,
                "--dur": `${dur}s`,
                "--delay": `${delay}s`,
                "--dx": `${dx}px`,
                "--dy": `${dy}px`,
              } as Vars
            }
          />
        ))}
        {BUBBLES.map(([left, size, dur, delay, wobble]) => (
          <span
            key={`b${left}`}
            className="ocean-bubble"
            style={
              {
                left: `${left}%`,
                width: size,
                height: size,
                "--dur": `${dur}s`,
                "--delay": `${delay}s`,
                "--wobble": `${wobble}px`,
              } as Vars
            }
          />
        ))}
      </div>
    </>
  );
}
