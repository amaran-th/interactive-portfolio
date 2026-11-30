import { test } from "node:test";
import assert from "node:assert/strict";
import { formatMonths, monthsOf, withDuration } from "./period.ts";

test("시작·끝 달을 모두 센다", () => {
  assert.equal(monthsOf("2024.02 – 08"), 7);
  assert.equal(monthsOf("2023.09 – 2025.02"), 18);
  assert.equal(monthsOf("2024.09 – 2026.09"), 25);
  assert.equal(monthsOf("2026.07"), null);
  assert.equal(monthsOf("2024"), null);
});

test("1년 이상은 년·개월로", () => {
  assert.equal(formatMonths(7), "7개월");
  assert.equal(formatMonths(18), "1년 6개월");
  assert.equal(formatMonths(24), "2년");
});

test("기간 범위 뒤에만 붙이고, 이미 붙은 것은 그대로", () => {
  assert.equal(withDuration("2024.02 – 08"), "2024.02 – 08(7개월)");
  assert.equal(
    withDuration("BDD 동아리 · 2023.11 – 2024.05"),
    "BDD 동아리 · 2023.11 – 2024.05(7개월)",
  );
  assert.equal(
    withDuration("2024.09 – 2026.09(2년 1개월)"),
    "2024.09 – 2026.09(2년 1개월)",
  );
  assert.equal(withDuration("2026.07"), "2026.07");
  assert.equal(withDuration(undefined), undefined);
});

test("이미 적힌 기간과 계산이 맞다", () => {
  for (const [range, label] of [
    ["2024.09 – 2026.09", "2년 1개월"],
    ["2026.03 – 2026.04", "2개월"],
    ["2026.06 – 2026.08", "3개월"],
    ["2025.03 – 12", "10개월"],
    ["2023.09 – 2025.02", "1년 6개월"],
    ["2023.11 – 12", "2개월"],
  ])
    assert.equal(formatMonths(monthsOf(range)!), label, range);
});
