/**
 * 기간 표기 — "2024.02 – 08" 같은 범위 뒤에 기간을 붙인다: "2024.02 – 08(7개월)", "2023.09 – 2025.02(1년 6개월)".
 * 시작·끝 달을 모두 센다(이력서 표기와 같다). 이미 "(…)"가 붙은 범위, 한 달·한 해만 적힌 값은 그대로 둔다.
 * 문장 안 숫자(예: 수치 라벨의 기간)에는 쓰지 않고, 기간 필드를 보여 줄 때만 쓴다.
 */

const RANGE =
  /(\d{4})\.(\d{1,2})(\s*[–~-]\s*)(?:(\d{4})\.)?(\d{1,2})(?![\d.])(?!\s*\()/g;

/** 개월 수 → "7개월", "1년 6개월", "2년" */
export function formatMonths(months: number): string {
  const y = Math.floor(months / 12);
  const m = months % 12;
  if (!y) return `${m}개월`;
  return m ? `${y}년 ${m}개월` : `${y}년`;
}

/** "2024.02 – 08" → 7(시작·끝 달 포함). 범위가 아니거나 끝이 앞서면 null */
export function monthsOf(period: string): number | null {
  RANGE.lastIndex = 0;
  const m = RANGE.exec(period);
  if (!m) return null;
  const [, y1, m1, , y2, m2] = m;
  const n =
    (Number(y2 ?? y1) - Number(y1)) * 12 + (Number(m2) - Number(m1)) + 1;
  return n > 0 ? n : null;
}

/** 글 안의 기간 범위마다 뒤에 "(N개월)"을 붙인다 */
export function withDuration(text: string): string;
export function withDuration(text: string | undefined): string | undefined;
export function withDuration(text: string | undefined) {
  if (!text) return text;
  return text.replace(RANGE, (whole) => {
    const n = monthsOf(whole);
    return n ? `${whole}(${formatMonths(n)})` : whole;
  });
}
