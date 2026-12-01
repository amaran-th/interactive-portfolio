"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  deletePixelArt,
  duplicatePixelArt,
  listPixelArt,
  PixelArt,
  renamePixelArt,
  resetAllPixelArt,
} from "../_shared/assetLibrary";
import ConfirmDialog from "./ConfirmDialog";
import ContextMenu, { ContextMenuItem } from "./ContextMenu";
import { CURSOR_POINTING } from "./cursors";
import DesktopIcon from "./DesktopIcon";
import FormatIcon from "./FormatIcon";
import LauncherIcon from "./LauncherIcon";
import TrashIcon from "./TrashIcon";
import WallpaperBackground from "./WallpaperBackground";
import WallpaperIcon from "./WallpaperIcon";
import {
  exportAsJPG,
  exportAsJSON,
  exportAsPNG,
  exportAsSVG,
} from "./exportPixelArt";
import {
  cleanUpLayout,
  getIconPosition,
  getMobileOrder,
  getStoredPosition,
  removeIconPositions,
  resetDesktopLayout,
  resetMobileOrder,
  setIconPosition,
  setIconPositions,
  setMobileOrder,
} from "./useDesktopLayout";
import {
  getIconScale,
  getMobileIconScale,
  GRID_STEP,
  ICON_BOX,
  ICON_GAP,
  ICON_PADDING,
  MOBILE_COLUMNS,
  MOBILE_ICON_CARD,
} from "./iconMetrics";
import {
  getMobileWallpaper,
  getWallpaper,
  resetMobileWallpaper,
  resetWallpaper,
  WALLPAPER_ID,
  WALLPAPER_ID_MOBILE,
} from "./wallpaper";
import { NARROW_BREAKPOINT, SHOW_JSON_IO } from "./types";

type Menu = { x: number; y: number; items: ContextMenuItem[] } | null;

// 아이콘/휴지통/포맷/배경화면/편집기의 대략적인 폭·높이(box-select 히트박스와 동일
// 기준, 기준 배율 1.0). 창 크기가 줄어들 때 이 크기만큼의 여유를 두고 컨테이너
// 안쪽으로 위치를 당겨온다.
const ICON_FOOTPRINT = ICON_BOX;

// 일반 픽셀아트 항목이 아닌 시스템 아이콘들 — 다중 선택·박스 선택·휴지통 삭제
// 대상에서 제외되고, 저장된 위치가 없을 때는 그리드 기본값 대신 CSS 코너 배치를 쓴다.
// 모바일에서는 아이콘을 한 번 탭하면 연다 — 움직이지 않고 이 시간 안에 뗀 것만 탭으로 본다.
// 길게 누르기(메뉴)도 이 시간을 기준으로 떠서 메뉴가 뜬 뒤 손을 떼도 열리지 않는다.
const TAP_MAX_MS = 500;

const TRASH_ID = "__trash__";
const FORMAT_ID = "__format__";
const LAUNCHER_ID = "__editor_launcher__";
const SPECIAL_ICON_IDS = [
  TRASH_ID,
  FORMAT_ID,
  WALLPAPER_ID,
  LAUNCHER_ID,
] as const;

// 아직 한 번도 옮긴 적 없는 특수 아이콘은 positions에 값이 없고 CSS 코너
// 클래스(bottom-4 right-4 등)로만 배치된다 — "정리하기"가 이들도 똑같이
// 격자에 맞춰 정리하려면 지금 화면에 보이는 실제 좌표가 필요하므로, 그
// 코너 클래스와 정확히 같은 값을 여기서 계산해준다.
function defaultSpecialCorner(
  id: string,
  containerWidth: number,
  containerHeight: number,
): { x: number; y: number } {
  const right = containerWidth - ICON_FOOTPRINT - 16;
  const bottom = containerHeight - ICON_FOOTPRINT - 16;
  switch (id) {
    case TRASH_ID:
      return { x: right, y: bottom };
    case FORMAT_ID:
      return { x: 16, y: bottom };
    case WALLPAPER_ID:
      return { x: right, y: 16 };
    default:
      return { x: 16, y: 16 };
  }
}

export default function Desktop({
  refreshSignal,
  onOpen,
  onCreate,
  onOpenLauncher,
  onFittedSizeChange,
}: {
  refreshSignal: number;
  onOpen: (id: string) => void;
  onCreate: () => void;
  onOpenLauncher: () => void;
  onFittedSizeChange?: (size: { width: number; height: number }) => void;
}) {
  const [items, setItems] = useState<PixelArt[]>([]);
  const [wallpaper, setWallpaper] = useState<PixelArt>(() => getWallpaper());
  const [mobileWallpaper, setMobileWallpaper] = useState<PixelArt>(() =>
    getMobileWallpaper(),
  );
  const [positions, setPositions] = useState<
    Record<string, { x: number; y: number }>
  >({});
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [menu, setMenu] = useState<Menu>(null);
  const [pendingDelete, setPendingDelete] = useState<string[] | null>(null);
  const [pendingFormat, setPendingFormat] = useState(false);
  const [box, setBox] = useState<{
    x0: number;
    y0: number;
    x1: number;
    y1: number;
  } | null>(null);
  const [trashHover, setTrashHover] = useState(false);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [fittedSize, setFittedSize] = useState<{
    width: number;
    height: number;
  } | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  // 드래그 중인 아이콘(들)이 항상 마우스 포인터를 따라다니며 휴지통 위를
  // 뒤덮어버려서, 드래그 도중에는 pointerenter/leave가 휴지통 자신이 아니라
  // 그 위에 있는 드래그 중인 아이콘에서 발생한다 — 그래서 마우스로 직접
  // 호버할 때는 잘 되던 휴지통 열림 애니메이션이 드래그 오버 중엔 안 켜졌다.
  // 이 ref로 포인터 좌표와 직접 겹침을 계산해 우회한다.
  const trashRef = useRef<HTMLDivElement>(null);
  // 특수 아이콘(트래시/포맷) 자체를 드래그하는 동안에는 pointerup이 그 위에서
  // 발생해도(예: 휴지통 위로 아이콘을 놓는 삭제 동작) 위치 이동으로만 처리해야 한다.
  const draggingSpecialRef = useRef<string | null>(null);
  // 모바일 탭 — pointerup에서 탭으로 판정된 아이콘 id를 적어 두고, 뒤이은 click에서 연다.
  // pointerup에서 바로 열면 바뀐 화면 위로 같은 click이 떨어져 엉뚱한 버튼이 눌린다.
  const tapIdRef = useRef<string | null>(null);
  const [mobileDrag, setMobileDrag] = useState<{
    id: string;
    dx: number;
    dy: number;
  } | null>(null);

  // 데스크탑 자체의 가로세로 비율을 배경화면 이미지 비율에 맞춘다 — 뷰포트를
  // 꽉 채우도록 배경화면을 늘리거나 자르는 대신, 데스크탑을 배경화면 비율의
  // 상자로 만들어 가능한 공간 안에 최대한 크게(letterbox) 가운데 정렬한다.
  // 다만 narrow(모바일) 폭에서는 편집창과 마찬가지로 letterbox 없이 뷰포트를
  // 그대로 채운다 — WallpaperBackground가 이미 object-fit: cover라 비율이
  // 달라져도 이미지가 찌그러지지 않고 잘릴 뿐이다.
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const ratio = wallpaper.width / wallpaper.height;
    const compute = () => {
      const rect = wrapper.getBoundingClientRect();
      setIsMobile(rect.width < NARROW_BREAKPOINT);
      if (rect.width < NARROW_BREAKPOINT) {
        setFittedSize({ width: rect.width, height: rect.height });
        onFittedSizeChange?.({ width: rect.width, height: rect.height });
        return;
      }
      let w = rect.width;
      let h = w / ratio;
      if (h > rect.height) {
        h = rect.height;
        w = h * ratio;
      }
      setFittedSize({ width: w, height: h });
      onFittedSizeChange?.({ width: w, height: h });
    };
    compute();
    const ro = new ResizeObserver(compute);
    ro.observe(wrapper);
    return () => ro.disconnect();
  }, [wallpaper.width, wallpaper.height, onFittedSizeChange]);

  // 데스크탑이 커진 만큼 아이콘·그리드·글자를 균일하게 확대하는 배율. 저장된
  // positions는 기준(배율 1.0) 좌표이므로 화면에 그릴 때 이 값을 곱하고,
  // 드래그·박스선택처럼 화면 좌표를 다시 저장 좌표로 되돌릴 때는 나눈다.
  const scale = getIconScale(fittedSize?.width);

  // 모바일 격자 순서 — 저장된 순서 중 지금도 존재하는 id만 먼저 그 순서로
  // 쓰고, 저장된 적 없는 새 id(새 파일 등)는 기본 순서 그대로 뒤에 붙인다.
  // 삭제된 파일은 defaultMobileOrder에 없으므로 자동으로 걸러진다.
  // 휴지통은 모바일 홈 화면에 아예 노출하지 않는다 — 드래그로 올려서
  // 삭제하는 상호작용 자체가 모바일 범위 밖이라 격자에 자리를 줄 필요가
  // 없다. defaultMobileOrder에서 빼면 예전에 저장된 순서에 TRASH_ID가
  // 남아있어도 위 필터(defaultMobileOrder.includes)에서 자동으로 걸러진다.
  const defaultMobileOrder = [
    LAUNCHER_ID,
    ...items.map((a) => a.id),
    WALLPAPER_ID,
    FORMAT_ID,
  ];
  const storedMobileOrder = getMobileOrder();
  // mobileOrder는 매 렌더마다 새로 계산되는 파생 배열이라(Task 2 설계 그대로 유지),
  // 아래 startMobileIconDrag의 의존성 배열에 넣으면 "매 렌더마다 바뀐다"는
  // exhaustive-deps 경고가 뜬다 — 드롭 시점의 최신 순서를 정확히 참조해야 하므로
  // (useMemo로 감싸는 건 이 태스크 범위 밖의 재선언이라) 의도적으로 무시한다.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const mobileOrder = [
    ...storedMobileOrder.filter((id) => defaultMobileOrder.includes(id)),
    ...defaultMobileOrder.filter((id) => !storedMobileOrder.includes(id)),
  ];
  const mobileScale = getMobileIconScale(fittedSize?.width ?? 0);
  const mobilePositions: Record<string, { x: number; y: number }> = {};
  mobileOrder.forEach((id, i) => {
    const col = i % MOBILE_COLUMNS;
    const row = Math.floor(i / MOBILE_COLUMNS);
    mobilePositions[id] = { x: col * GRID_STEP, y: row * GRID_STEP };
  });
  const effectivePositions = isMobile ? mobilePositions : positions;
  const effectiveScale = isMobile ? mobileScale : scale;

  const refresh = useCallback(() => {
    const list = listPixelArt();
    setItems(list);
    setWallpaper(getWallpaper());
    setMobileWallpaper(getMobileWallpaper());
    // getIconPosition은 기준 좌표를 다루므로 화면 폭이 아니라 배율로 나눈
    // 기준 폭을 넘긴다 — 그래야 배율과 무관하게 열 수가 일정하게 계산된다.
    const measuredWidth = containerRef.current?.getBoundingClientRect().width;
    const baseWidth = measuredWidth
      ? measuredWidth / getIconScale(measuredWidth)
      : undefined;
    const pos: Record<string, { x: number; y: number }> = {};
    list.forEach((art) => {
      pos[art.id] = getIconPosition(art.id, baseWidth);
    });
    // 특수 아이콘은 아직 옮긴 적이 없으면(저장된 위치 없음) positions에 아예 넣지
    // 않는다 — 렌더링에서 이 경우 CSS 코너 클래스(bottom-4 right-4 등)로 기본
    // 배치하고, 첫 드래그 시점에 실제 화면 위치를 시작점으로 삼는다.
    for (const id of SPECIAL_ICON_IDS) {
      const stored = getStoredPosition(id);
      if (stored) pos[id] = stored;
    }
    setPositions(pos);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    refresh();
    // refreshSignal: 편집창이 이제 desktop 위에 겹쳐 뜨는 방식이라 desktop이 더 이상
    // 화면 전환마다 재마운트되지 않는다 — 편집창을 닫을 때마다 이 값이 바뀌어
    // 저장소를 다시 읽어온다(그러지 않으면 방금 저장한 작품이 반영되지 않는다).
  }, [refresh, refreshSignal]);

  // 저장된 위치는 그 어떤 값이든(컨테이너 밖으로 벗어나는 값도) 그대로 존중한다
  // — 컨테이너 자체의 overflow-hidden이 넘어간 부분을 시각적으로 가려주므로,
  // 창 크기가 줄어들어 아이콘이 안 보이는 영역으로 밀려도 강제로 안쪽으로
  // 당겨오지 않는다(그렇게 당겨오면 편집기를 여닫기만 해도, 혹은 창 크기가
  // 아주 살짝만 바뀌어도 아이콘이 슬쩍 옮겨진 것처럼 보였다). 다시 보이게
  // 하려면 "정리하기"로 되찾으면 된다.

  const startBoxSelect = useCallback(
    (e: React.PointerEvent) => {
      if (e.button !== 0) return;
      // 아이콘 위치는 컨테이너 기준 좌표인데 pointer 이벤트는 뷰포트 기준 좌표라
      // 오프셋 보정 없이 비교하면 실제 화면 위치와 어긋나는 버그가 있었다.
      const rect = containerRef.current?.getBoundingClientRect();
      const offsetX = rect?.left ?? 0;
      const offsetY = rect?.top ?? 0;
      const x0 = e.clientX - offsetX;
      const y0 = e.clientY - offsetY;
      setBox({ x0, y0, x1: x0, y1: y0 });
      setSelected(new Set());

      const move = (ev: PointerEvent) =>
        setBox({ x0, y0, x1: ev.clientX - offsetX, y1: ev.clientY - offsetY });
      const up = (ev: PointerEvent) => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        const curX = ev.clientX - offsetX;
        const curY = ev.clientY - offsetY;
        const minX = Math.min(x0, curX);
        const maxX = Math.max(x0, curX);
        const minY = Math.min(y0, curY);
        const maxY = Math.max(y0, curY);
        const next = new Set<string>();
        for (const art of items) {
          const p = positions[art.id];
          if (!p) continue;
          // positions는 기준 좌표, box는 화면 좌표 — 비교 전에 배율을 맞춘다.
          const px = p.x * scale;
          const py = p.y * scale;
          const footprint = ICON_FOOTPRINT * scale;
          if (
            px + footprint >= minX &&
            px <= maxX &&
            py + footprint >= minY &&
            py <= maxY
          )
            next.add(art.id);
        }
        setSelected(next);
        setBox(null);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    },
    [items, positions, scale],
  );

  // 일반 픽셀아트 아이콘과 트래시/포맷 같은 특수 아이콘이 모두 이 함수 하나로
  // 드래그된다 — "이 창에 들어가는 모든 파일의 시각적 인터랙션은 동일해야" 하므로
  // 별도 구현을 두지 않는다. 다중 선택·Ctrl/Shift 토글은 일반 아이콘에만 적용된다.
  const startIconDrag = useCallback(
    (id: string, e: React.PointerEvent) => {
      e.stopPropagation();
      if (e.button !== 0) return;
      const isSpecial = (SPECIAL_ICON_IDS as readonly string[]).includes(id);

      if (!isSpecial && (e.ctrlKey || e.metaKey || e.shiftKey)) {
        setSelected((prev) => {
          const next = new Set(prev);
          if (next.has(id)) next.delete(id);
          else next.add(id);
          return next;
        });
        return;
      }

      if (isSpecial) {
        draggingSpecialRef.current = id;
        // 드래그 중에는 휴지통이 마우스 아래에서 움직이면서 pointerenter/leave가
        // 반복 발생해 열림/닫힘 그림이 깜빡였다 — 드래그 시작 시 고정으로 닫힘
        // 상태로 되돌리고, 드래그 중 hover 갱신을 막는다(아래 hover 핸들러 참조).
        if (id === TRASH_ID) setTrashHover(false);
      }

      const group =
        !isSpecial && selected.has(id) ? Array.from(selected) : [id];
      if (!isSpecial && !selected.has(id)) setSelected(new Set([id]));

      const containerRect = containerRef.current?.getBoundingClientRect();
      const offsetX = containerRect?.left ?? 0;
      const offsetY = containerRect?.top ?? 0;
      // 아직 저장된 위치가 없는 아이콘(트래시/포맷의 기본 코너 배치)은 지금 실제
      // 화면에 보이는 위치를 컨테이너 기준 좌표로 환산해 드래그 시작점으로 삼는다
      // — 그래야 첫 드래그에서 위치가 갑자기 튀지 않는다. 화면 좌표는 배율로
      // 나눠 기준 좌표로 되돌린다(startPositions는 기준 좌표 기준).
      const startPositions = group.map((gid) => {
        const existing = positions[gid];
        if (existing) return { id: gid, ...existing };
        const rect = e.currentTarget.getBoundingClientRect();
        return {
          id: gid,
          x: (rect.left - offsetX) / scale,
          y: (rect.top - offsetY) / scale,
        };
      });

      const startX = e.clientX;
      const startY = e.clientY;
      // 더블클릭으로 열 때도 매번 pointerdown이 이 핸들러를 거치는데, 두 번의
      // 클릭 사이 손이 한두 픽셀만 흔들려도 즉시 드래그로 취급해 아이콘이
      // 저장되지 않은 미세한 위치로 슬쩍 옮겨져 버렸다 — 일정 거리 이상
      // 움직였을 때만 실제로 드래그로 보고, 그 전까지는 위치를 건드리지 않는다.
      const MOVE_THRESHOLD = 4;
      let moved = false;

      const move = (ev: PointerEvent) => {
        const dx = ev.clientX - startX;
        const dy = ev.clientY - startY;
        if (!moved && Math.hypot(dx, dy) < MOVE_THRESHOLD) return;
        moved = true;
        setPositions((prev) => {
          const next = { ...prev };
          // dx/dy는 화면 이동량 — 배율로 나눠 기준 좌표 이동량으로 저장한다.
          for (const sp of startPositions)
            next[sp.id] = { x: sp.x + dx / scale, y: sp.y + dy / scale };
          return next;
        });
        // 드래그 중인 아이콘이 포인터를 따라다니며 휴지통을 뒤덮어 네이티브
        // pointerenter/leave가 휴지통 자신에는 발생하지 않는다 — 실제 포인터
        // 좌표와 휴지통 사각형을 직접 비교해 열림 상태를 갱신한다.
        if (id !== TRASH_ID) {
          const rect = trashRef.current?.getBoundingClientRect();
          setTrashHover(
            !!rect &&
              ev.clientX >= rect.left &&
              ev.clientX <= rect.right &&
              ev.clientY >= rect.top &&
              ev.clientY <= rect.bottom,
          );
        }
      };
      const up = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        window.removeEventListener("pointercancel", up);
        if (moved) {
          setPositions((prev) => {
            for (const sp of startPositions) {
              const p = prev[sp.id];
              if (p) setIconPosition(sp.id, p.x, p.y);
            }
            return prev;
          });
        }
        if (isSpecial) draggingSpecialRef.current = null;
        // 드래그가 어디서 끝나든(휴지통 위든 아니든) 열림 애니메이션은 항상
        // 닫힌 상태로 돌아가야 한다 — 실제 삭제 처리는 기존 onPointerUp의
        // handleTrashDrop이 그대로 맡는다.
        if (id !== TRASH_ID) setTrashHover(false);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      // 시스템 제스처 등으로 pointerup 없이 드래그가 끊기면 draggingSpecialRef가
      // 계속 채워진 채로 남으므로 pointercancel도 같이 처리한다.
      window.addEventListener("pointercancel", up);
    },
    [selected, positions, scale],
  );

  // 모바일 격자 전용 — 자유 좌표를 옮기는 대신, 놓은 위치가 속한 격자 칸의
  // 인덱스로 순서를 바꾼다. 드래그 중에는 집은 아이콘만 포인터를 따라
  // 보이고(다른 아이콘은 실시간 재배치 없이 그대로), 놓는 순간 한 번만
  // 순서를 계산해 저장한다.
  const startMobileIconDrag = useCallback(
    (id: string, e: React.PointerEvent) => {
      e.stopPropagation();
      if (e.button !== 0) return;
      const startX = e.clientX;
      const startY = e.clientY;
      const MOVE_THRESHOLD = 4;
      const startedAt = performance.now();
      let moved = false;
      tapIdRef.current = null;

      const move = (ev: PointerEvent) => {
        const dx = ev.clientX - startX;
        const dy = ev.clientY - startY;
        if (!moved && Math.hypot(dx, dy) < MOVE_THRESHOLD) return;
        moved = true;
        setMobileDrag({ id, dx, dy });
      };
      const up = (ev: PointerEvent) => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        window.removeEventListener("pointercancel", up);
        if (
          !moved &&
          ev.type === "pointerup" &&
          performance.now() - startedAt < TAP_MAX_MS
        ) {
          tapIdRef.current = id;
        }
        if (moved) {
          const rect = containerRef.current?.getBoundingClientRect();
          const cellPx = effectiveScale * GRID_STEP;
          const relX = ev.clientX - (rect?.left ?? 0);
          const relY = ev.clientY - (rect?.top ?? 0);
          const col = Math.min(
            MOBILE_COLUMNS - 1,
            Math.max(0, Math.floor(relX / cellPx)),
          );
          const row = Math.max(0, Math.floor(relY / cellPx));
          const targetIndex = Math.min(
            mobileOrder.length - 1,
            row * MOBILE_COLUMNS + col,
          );
          const next = mobileOrder.filter((oid) => oid !== id);
          next.splice(targetIndex, 0, id);
          setMobileOrder(next);
        }
        setMobileDrag(null);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      window.addEventListener("pointercancel", up);
    },
    [mobileOrder, effectiveScale],
  );

  // 모바일에는 마우스 우클릭이 없으므로 꾹 누르기(길게 누르기)를 우클릭
  // 메뉴의 모바일 대응 제스처로 추가한다. 드래그(startMobileIconDrag)와는
  // 완전히 독립된 리스너로 동작해 기존 드래그·우클릭 로직은 건드리지
  // 않는다 — 손가락이 일정 거리 이상 움직이면(드래그로 판정되는 것과 같은
  // 임계값) 다음 우클릭 메뉴가 뜨지 않도록 스스로 취소한다.
  // 모바일 탭으로 판정된 그 아이콘의 click일 때만 연다(데스크톱은 더블클릭으로 연다)
  const tapOpen = (id: string, open: () => void) => () => {
    if (!isMobile || tapIdRef.current !== id) return;
    tapIdRef.current = null;
    open();
  };

  const LONG_PRESS_MOVE_THRESHOLD = 4;

  const startLongPress = useCallback(
    (e: React.PointerEvent, onFire: (x: number, y: number) => void) => {
      const startX = e.clientX;
      const startY = e.clientY;
      let done = false;

      const cleanup = () => {
        clearTimeout(timer);
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", cancel);
        window.removeEventListener("pointercancel", cancel);
      };
      const cancel = () => {
        if (done) return;
        done = true;
        cleanup();
      };
      const move = (ev: PointerEvent) => {
        const dx = ev.clientX - startX;
        const dy = ev.clientY - startY;
        if (Math.hypot(dx, dy) >= LONG_PRESS_MOVE_THRESHOLD) cancel();
      };
      const timer = window.setTimeout(() => {
        if (done) return;
        done = true;
        cleanup();
        onFire(startX, startY);
      }, TAP_MAX_MS);

      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", cancel);
      window.addEventListener("pointercancel", cancel);
    },
    [],
  );

  const handleTrashDrop = useCallback(() => {
    setTrashHover(false);
    if (draggingSpecialRef.current === TRASH_ID) return;
    if (selected.size === 0) return;
    setPendingDelete(Array.from(selected));
  }, [selected]);

  const confirmDelete = useCallback(() => {
    if (!pendingDelete) return;
    deletePixelArt(pendingDelete);
    removeIconPositions(pendingDelete);
    setSelected(new Set());
    setPendingDelete(null);
    refresh();
  }, [pendingDelete, refresh]);

  // macOS의 "정리하기"처럼, 일반 파일과 특수 아이콘(휴지통/포맷/배경화면/편집기)
  // 모두를 예외 없이 지금 위치에서 가장 가까운 격자 칸으로 스냅한다. 여러
  // 아이콘이 같은 칸에 대응되면 먼저 처리된 쪽이 그 칸을 차지하고 나머지는
  // 그 뒤로 순차적으로 다음 빈 칸에 배치된다(cleanUpLayout 참고).
  const handleCleanUp = useCallback(() => {
    const rect = containerRef.current?.getBoundingClientRect();
    // cleanUpLayout·defaultSpecialCorner는 기준 좌표로 계산하므로 화면
    // 크기를 배율로 나눠 기준 크기로 넘긴다.
    const containerWidth = (rect?.width ?? 0) / scale;
    const containerHeight = (rect?.height ?? 0) / scale;
    const entries = [
      ...items.map((art) => ({
        id: art.id,
        ...(positions[art.id] ?? { x: 0, y: 0 }),
      })),
      ...SPECIAL_ICON_IDS.map((id) => ({
        id,
        ...(positions[id] ??
          defaultSpecialCorner(id, containerWidth, containerHeight)),
      })),
    ];
    setIconPositions(cleanUpLayout(entries, containerWidth, containerHeight));
    refresh();
  }, [items, positions, refresh, scale]);

  const confirmFormat = useCallback(() => {
    resetAllPixelArt();
    resetDesktopLayout();
    resetWallpaper();
    resetMobileWallpaper();
    resetMobileOrder();
    setSelected(new Set());
    setPendingFormat(false);
    refresh();
  }, [refresh]);

  // 시스템 아이콘(트래시/포맷)은 이름 변경·삭제가 불가능하다는 걸 명시적으로
  // 보여주기 위해 비활성화된 상태로라도 항목을 그대로 노출한다.
  const systemIconMenuItems: ContextMenuItem[] = [
    { label: "이름 바꾸기", onClick: () => {}, disabled: true },
    { label: "삭제", onClick: () => {}, disabled: true },
  ];

  // 특수 아이콘(휴지통/포맷/배경화면/편집기)도 일반 아이콘과 똑같이 배율만큼
  // 확대한다 — SVG라 transform 스케일로 늘려도 뭉개지지 않는다. 저장된 위치가
  // 없으면 defaultSpecialCorner와 같은 코너 자리를 화면 좌표로 환산해 쓴다.
  const specialIconStyle = (id: string): React.CSSProperties => {
    const stored = positions[id];
    const base =
      stored ??
      (fittedSize
        ? defaultSpecialCorner(
            id,
            fittedSize.width / scale,
            fittedSize.height / scale,
          )
        : null);
    return {
      cursor: CURSOR_POINTING,
      width: ICON_BOX,
      padding: ICON_PADDING,
      gap: ICON_GAP,
      transform: `scale(${scale})`,
      transformOrigin: "top left",
      ...(base ? { left: base.x * scale, top: base.y * scale } : undefined),
    };
  };

  return (
    <div
      ref={wrapperRef}
      className="flex h-full w-full items-center justify-center overflow-hidden"
    >
      <div
        ref={containerRef}
        className="relative select-none overflow-hidden"
        style={
          fittedSize
            ? { width: fittedSize.width, height: fittedSize.height }
            : { width: "100%", height: "100%" }
        }
        onPointerDown={
          isMobile
            ? (e) =>
                startLongPress(e, (x, y) =>
                  setMenu({
                    x,
                    y,
                    items: [
                      { label: "새로 만들기", onClick: onCreate },
                      { label: "정리하기", onClick: handleCleanUp },
                    ],
                  }),
                )
            : startBoxSelect
        }
        onContextMenu={(e) => {
          e.preventDefault();
          setMenu({
            x: e.clientX,
            y: e.clientY,
            items: [
              { label: "새로 만들기", onClick: onCreate },
              { label: "정리하기", onClick: handleCleanUp },
            ],
          });
        }}
      >
        <WallpaperBackground art={isMobile ? mobileWallpaper : wallpaper} />

        {items.map((art) => {
          const p = effectivePositions[art.id];
          if (!p) return null;
          return (
            <DesktopIcon
              key={art.id}
              art={art}
              x={
                mobileDrag?.id === art.id
                  ? p.x + mobileDrag.dx / effectiveScale
                  : p.x
              }
              y={
                mobileDrag?.id === art.id
                  ? p.y + mobileDrag.dy / effectiveScale
                  : p.y
              }
              scale={effectiveScale}
              mobileLayout={isMobile}
              dragging={mobileDrag?.id === art.id}
              selected={selected.has(art.id)}
              editing={renamingId === art.id}
              onPointerDownIcon={(e) => {
                if (isMobile) {
                  startMobileIconDrag(art.id, e);
                  startLongPress(e, (x, y) =>
                    setMenu({
                      x,
                      y,
                      items: [
                        {
                          label: "이름 바꾸기",
                          onClick: () => setRenamingId(art.id),
                        },
                        {
                          label: "PNG로 내보내기",
                          onClick: () => exportAsPNG(art),
                        },
                        {
                          label: "SVG로 내보내기",
                          onClick: () => exportAsSVG(art),
                        },
                        ...(SHOW_JSON_IO
                          ? [
                              {
                                label: "JSON으로 내보내기",
                                onClick: () => exportAsJSON(art),
                              },
                            ]
                          : []),
                        {
                          label: "JPG로 내보내기 (손실 압축)",
                          onClick: () => exportAsJPG(art),
                        },
                        {
                          label: "복제",
                          onClick: () => {
                            duplicatePixelArt(art.id);
                            refresh();
                          },
                        },
                        {
                          label: "삭제",
                          danger: true,
                          onClick: () => setPendingDelete([art.id]),
                        },
                      ],
                    }),
                  );
                } else {
                  startIconDrag(art.id, e);
                }
              }}
              onDoubleClick={() => {
                if (!isMobile) onOpen(art.id);
              }}
              onTap={tapOpen(art.id, () => onOpen(art.id))}
              onRenameConfirm={(next) => {
                renamePixelArt(art.id, next);
                setRenamingId(null);
                refresh();
              }}
              onRenameCancel={() => setRenamingId(null)}
              onContextMenu={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setMenu({
                  x: e.clientX,
                  y: e.clientY,
                  items: [
                    {
                      label: "이름 바꾸기",
                      onClick: () => setRenamingId(art.id),
                    },
                    {
                      label: "PNG로 내보내기",
                      onClick: () => exportAsPNG(art),
                    },
                    {
                      label: "SVG로 내보내기",
                      onClick: () => exportAsSVG(art),
                    },
                    ...(SHOW_JSON_IO
                      ? [
                          {
                            label: "JSON으로 내보내기",
                            onClick: () => exportAsJSON(art),
                          },
                        ]
                      : []),
                    {
                      label: "JPG로 내보내기 (손실 압축)",
                      onClick: () => exportAsJPG(art),
                    },
                    {
                      label: "복제",
                      onClick: () => {
                        duplicatePixelArt(art.id);
                        refresh();
                      },
                    },
                    {
                      label: "삭제",
                      danger: true,
                      onClick: () => setPendingDelete([art.id]),
                    },
                  ],
                });
              }}
            />
          );
        })}

        {box && (
          <div
            className="pointer-events-none absolute bg-violet-500/10 shadow-[inset_0_0_0_1px_rgba(139,92,246,0.6)]"
            style={{
              left: Math.min(box.x0, box.x1),
              top: Math.min(box.y0, box.y1),
              width: Math.abs(box.x1 - box.x0),
              height: Math.abs(box.y1 - box.y0),
            }}
          />
        )}

        {!isMobile && (
          <div
            ref={trashRef}
            onPointerDown={(e) => startIconDrag(TRASH_ID, e)}
            onPointerEnter={() =>
              draggingSpecialRef.current !== TRASH_ID && setTrashHover(true)
            }
            onPointerLeave={() =>
              draggingSpecialRef.current !== TRASH_ID && setTrashHover(false)
            }
            onPointerUp={handleTrashDrop}
            onContextMenu={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setMenu({
                x: e.clientX,
                y: e.clientY,
                items: systemIconMenuItems,
              });
            }}
            className={`absolute flex flex-col items-center ${effectivePositions[TRASH_ID] ? "" : "bottom-4 right-4"}`}
            style={specialIconStyle(TRASH_ID)}
            title="선택한 아이콘을 여기로 드래그해 삭제 · 드래그해서 위치 이동 가능"
          >
            <TrashIcon active={trashHover} />
            <span className="w-full truncate text-center text-[10px] text-gray-600">
              휴지통
            </span>
          </div>
        )}

        <div
          onPointerDown={(e) => {
            if (isMobile) {
              startMobileIconDrag(FORMAT_ID, e);
              startLongPress(e, (x, y) =>
                setMenu({ x, y, items: systemIconMenuItems }),
              );
            } else {
              startIconDrag(FORMAT_ID, e);
            }
          }}
          onDoubleClick={isMobile ? undefined : () => setPendingFormat(true)}
          onClick={tapOpen(FORMAT_ID, () => setPendingFormat(true))}
          onContextMenu={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setMenu({ x: e.clientX, y: e.clientY, items: systemIconMenuItems });
          }}
          className={`absolute flex flex-col items-center hover:bg-black/5 ${effectivePositions[FORMAT_ID] ? "" : "bottom-4 left-4"}`}
          style={
            isMobile
              ? {
                  left:
                    (effectivePositions[FORMAT_ID].x +
                      (mobileDrag?.id === FORMAT_ID
                        ? mobileDrag.dx / effectiveScale
                        : 0)) *
                    effectiveScale,
                  top:
                    (effectivePositions[FORMAT_ID].y +
                      (mobileDrag?.id === FORMAT_ID
                        ? mobileDrag.dy / effectiveScale
                        : 0)) *
                    effectiveScale,
                  width: ICON_BOX * effectiveScale,
                  padding: ICON_PADDING * effectiveScale,
                  gap: ICON_GAP * effectiveScale,
                  zIndex: mobileDrag?.id === FORMAT_ID ? 50 : undefined,
                }
              : specialIconStyle(FORMAT_ID)
          }
          title="더블클릭하면 이 프로젝트의 저장된 모든 작품과 배치를 초기화합니다 · 드래그해서 위치 이동 가능"
        >
          {isMobile ? (
            <div className={MOBILE_ICON_CARD}>
              <FormatIcon scale={effectiveScale} />
            </div>
          ) : (
            <FormatIcon />
          )}
          <span className="w-full truncate text-center text-[10px] text-gray-600">
            포맷
          </span>
        </div>

        <div
          onPointerDown={(e) => {
            if (isMobile) {
              startMobileIconDrag(WALLPAPER_ID, e);
              startLongPress(e, (x, y) =>
                setMenu({ x, y, items: systemIconMenuItems }),
              );
            } else {
              startIconDrag(WALLPAPER_ID, e);
            }
          }}
          onDoubleClick={isMobile ? undefined : () => onOpen(WALLPAPER_ID)}
          onClick={tapOpen(WALLPAPER_ID, () => onOpen(WALLPAPER_ID_MOBILE))}
          onContextMenu={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setMenu({ x: e.clientX, y: e.clientY, items: systemIconMenuItems });
          }}
          className={`absolute flex flex-col items-center hover:bg-black/5 ${effectivePositions[WALLPAPER_ID] ? "" : "top-4 right-4"}`}
          style={
            isMobile
              ? {
                  left:
                    (effectivePositions[WALLPAPER_ID].x +
                      (mobileDrag?.id === WALLPAPER_ID
                        ? mobileDrag.dx / effectiveScale
                        : 0)) *
                    effectiveScale,
                  top:
                    (effectivePositions[WALLPAPER_ID].y +
                      (mobileDrag?.id === WALLPAPER_ID
                        ? mobileDrag.dy / effectiveScale
                        : 0)) *
                    effectiveScale,
                  width: ICON_BOX * effectiveScale,
                  padding: ICON_PADDING * effectiveScale,
                  gap: ICON_GAP * effectiveScale,
                  zIndex: mobileDrag?.id === WALLPAPER_ID ? 50 : undefined,
                }
              : specialIconStyle(WALLPAPER_ID)
          }
          title="더블클릭하면 배경화면을 편집합니다 · 드래그해서 위치 이동 가능"
        >
          {isMobile ? (
            <div className={MOBILE_ICON_CARD}>
              <WallpaperIcon
                art={isMobile ? mobileWallpaper : wallpaper}
                scale={effectiveScale}
              />
            </div>
          ) : (
            <WallpaperIcon art={isMobile ? mobileWallpaper : wallpaper} />
          )}
          <span className="w-full truncate text-center text-[10px] text-gray-600">
            배경화면
          </span>
        </div>

        <div
          onPointerDown={(e) => {
            if (isMobile) {
              startMobileIconDrag(LAUNCHER_ID, e);
              startLongPress(e, (x, y) =>
                setMenu({ x, y, items: systemIconMenuItems }),
              );
            } else {
              startIconDrag(LAUNCHER_ID, e);
            }
          }}
          onDoubleClick={isMobile ? undefined : onOpenLauncher}
          onClick={tapOpen(LAUNCHER_ID, onOpenLauncher)}
          onContextMenu={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setMenu({ x: e.clientX, y: e.clientY, items: systemIconMenuItems });
          }}
          className={`absolute flex flex-col items-center hover:bg-black/5 ${effectivePositions[LAUNCHER_ID] ? "" : "top-4 left-4"}`}
          style={
            isMobile
              ? {
                  left:
                    (effectivePositions[LAUNCHER_ID].x +
                      (mobileDrag?.id === LAUNCHER_ID
                        ? mobileDrag.dx / effectiveScale
                        : 0)) *
                    effectiveScale,
                  top:
                    (effectivePositions[LAUNCHER_ID].y +
                      (mobileDrag?.id === LAUNCHER_ID
                        ? mobileDrag.dy / effectiveScale
                        : 0)) *
                    effectiveScale,
                  width: ICON_BOX * effectiveScale,
                  padding: ICON_PADDING * effectiveScale,
                  gap: ICON_GAP * effectiveScale,
                  zIndex: mobileDrag?.id === LAUNCHER_ID ? 50 : undefined,
                }
              : specialIconStyle(LAUNCHER_ID)
          }
          title="더블클릭하면 새로 만들기·기존 파일 열기·이미지 불러오기를 선택할 수 있습니다 · 드래그해서 위치 이동 가능"
        >
          {isMobile ? (
            <div className={MOBILE_ICON_CARD}>
              <LauncherIcon scale={effectiveScale} />
            </div>
          ) : (
            <LauncherIcon />
          )}
          <span className="w-full truncate text-center text-[10px] text-gray-600">
            편집기
          </span>
        </div>

        {menu && (
          <ContextMenu
            x={menu.x}
            y={menu.y}
            items={menu.items}
            onClose={() => setMenu(null)}
          />
        )}
        {pendingDelete && (
          <ConfirmDialog
            message={`${pendingDelete.length}개 항목을 삭제하시겠습니까?`}
            onConfirm={confirmDelete}
            onCancel={() => setPendingDelete(null)}
          />
        )}
        {pendingFormat && (
          <ConfirmDialog
            message="저장된 모든 픽셀아트와 아이콘 배치를 초기화합니다. 되돌릴 수 없습니다. 계속할까요?"
            onConfirm={confirmFormat}
            onCancel={() => setPendingFormat(false)}
          />
        )}
      </div>
    </div>
  );
}
