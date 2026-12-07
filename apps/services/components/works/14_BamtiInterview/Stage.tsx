"use client";

import type { CSSProperties, ReactNode } from "react";
import {
  interviewerPhoto,
  photoDeskLine,
  roomPhoto,
  type Settings,
} from "./interview";
import { tr } from "./lang";
import { Photo, PersonPlaceholder, RoomPlaceholder } from "./look";
import type { CustomPhotos } from "./storage";

/** 면접관 사진 후보(업로드 사진이 있으면 그것부터) */
export function interviewerSrcs(s: Settings, photos: CustomPhotos): string[] {
  const preset = interviewerPhoto(s.interviewer);
  return s.interviewer.customPhoto && photos.interviewer
    ? [photos.interviewer, preset]
    : [preset];
}

export function roomSrcs(s: Settings, photos: CustomPhotos): string[] {
  const preset = roomPhoto(s.room);
  const list = preset ? [preset] : [];
  return s.customRoom && photos.room ? [photos.room, ...list] : list;
}

/**
 * 면접장 한 장면: 배경 → 면접관 → 책상·명찰. 대사창 같은 덧붙임은 children으로 받는다.
 * 사진 파일이 없으면 자리 표시 틀과 파일 이름을 보여 준다.
 */
export default function Stage({
  settings,
  photos,
  children,
}: {
  settings: Settings;
  photos: CustomPhotos;
  children?: ReactNode;
}) {
  const iv = settings.interviewer;
  const name = iv.name || tr("면접관", "面接官");
  const ivSrcs = interviewerSrcs(settings, photos);
  const rmSrcs = roomSrcs(settings, photos);
  const slotName = (p: string) => p.split("/").pop() ?? p;
  // 사진 속 책상을 쓰면 그 책상 앞 모서리가 그림 책상과 같은 높이(위에서 70%)에 오게 사진을 놓는다.
  // 사진은 가로를 꽉 채우고(필요하면 더 키우고) 위쪽(천장)을 조금 자른다. 사진 아래로 남는 칸은
  // 사진 맨 아래 책상 면 띠를 세로로 늘려 이어 붙인다 — 그래야 대사창이 책상·명찰을 가리지 않는다
  const deskLine = photoDeskLine(settings, !!photos.room);
  const photoDesk = deskLine === null ? null : deskLayout(deskLine);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#2a2a2a] select-none [container-type:size]">
      {photoDesk ? (
        <>
          <Photo
            srcs={rmSrcs}
            alt={tr("면접장 배경", "面接会場の背景")}
            className="absolute left-1/2 -translate-x-1/2"
            style={photoDesk.photo}
            imgClassName="h-full w-full"
            fallback={<RoomPlaceholder />}
          />
          <div
            aria-hidden
            className="absolute left-1/2 -translate-x-1/2 bg-bottom bg-no-repeat"
            style={{ ...photoDesk.extension, backgroundImage: `url(${rmSrcs[0]})` }}
          />
        </>
      ) : (
        <Photo
          srcs={rmSrcs}
          alt={tr("면접장 배경", "面接会場の背景")}
          className="absolute inset-0"
          imgClassName="h-full w-full object-cover"
          fallback={<RoomPlaceholder label={roomPhoto(settings.room) ? slotName(roomPhoto(settings.room)!) : undefined} />}
        />
      )}

      {/* 면접관 — 사진 아랫변(잘린 몸통)이 책상 뒤쪽 모서리에 딱 닿게 둔다. 사진(380×350) 비율에 맞춘 틀 */}
      <Photo
        srcs={ivSrcs}
        alt={`${tr("면접관", "面接官")} ${iv.name}`}
        className="absolute bottom-[29.6%] left-1/2 aspect-[38/35] h-[62%] max-w-[96%] -translate-x-1/2"
        imgClassName="h-full w-full object-contain object-bottom drop-shadow-[0_6px_10px_rgba(0,0,0,0.35)]"
        fallback={<PersonPlaceholder label={slotName(interviewerPhoto(iv))} />}
      />

      {/* 책상 — 배경 사진에 책상이 있으면 그리지 않는다 */}
      {!photoDesk && (
        <div
          className="absolute inset-x-0 bottom-0 h-[30%]"
          style={{
            background:
              "linear-gradient(#b0703e 0%, #8a5229 12%, #6e3f1f 100%)",
            boxShadow: "0 -4px 0 #c98a55 inset, 0 -6px 14px rgba(0,0,0,0.35)",
          }}
        >
          <div className="absolute inset-x-0 top-0 h-[10%] bg-[#d39a62]" />
        </div>
      )}

      {/* 명찰 — 모은 손을 가리지 않게 면접관 오른쪽 책상 위에 둔다. 화면이 좁으면 오른쪽 끝에 붙는다 */}
      <div
        className="absolute bottom-[26%] text-center"
        style={{
          width: "clamp(96px, 16cqw, 180px)",
          left: "min(calc(50% + 32cqh), calc(98% - clamp(96px, 16cqw, 180px)))",
        }}
      >
        {/* 투명 아크릴 꽂이에 종이 명찰을 끼운 사무용 명패 — 위 띠에 직함, 아래에 이름 */}
        <div
          className={`relative rounded-[3px] p-[3px] sm:p-1`}
          style={{
            background:
              "linear-gradient(160deg, rgba(235,245,255,0.7), rgba(210,228,240,0.35) 40%, rgba(235,245,255,0.5))",
            boxShadow:
              "inset 0 0 0 1px rgba(255,255,255,0.9), inset 0 2px 0 rgba(255,255,255,0.8), 0 0 0 1px rgba(60,80,100,0.25)",
          }}
        >
          <div className="overflow-hidden bg-white text-center shadow-[0_0_0_1px_rgba(0,0,0,0.08)]">
            {iv.title && (
              <p
                className={`truncate font-bold tracking-[0.2em] text-white py-1 text-[10px] sm:py-1.5 sm:text-sm`}
                style={{ background: "#1f86d1" }}
              >
                {iv.title}
              </p>
            )}
            {/* 이름이 길면(일본어 이름 등) 글자를 줄이고 자간을 좁혀 명패 안에 다 보이게 한다. 줄 높이는 그대로 */}
            <p
              className={`truncate font-bold text-[#111] leading-[44px] sm:leading-[71px] ${
                name.length <= 3
                  ? "tracking-[0.2em] text-base sm:text-[26px]"
                  : name.length <= 5
                    ? "tracking-[0.1em] text-sm sm:text-[22px]"
                    : "tracking-normal text-xs sm:text-lg"
              }`}
              style={{
                paddingLeft:
                  name.length <= 3 ? "0.2em" : name.length <= 5 ? "0.1em" : 0,
              }}
            >
              {name}
            </p>
          </div>
          {/* 아크릴 표면 반사광 */}
          <div
            className="pointer-events-none absolute inset-0 rounded-[3px]"
            style={{
              background:
                "linear-gradient(115deg, rgba(255,255,255,0) 35%, rgba(255,255,255,0.45) 46%, rgba(255,255,255,0) 58%)",
            }}
          />
        </div>
        {/* 앞으로 꺾인 투명 받침 */}
        <div
          className={`relative -mx-[3%] rounded-b-[2px] h-2 sm:h-2.5`}
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.75), rgba(255,255,255,0.25))",
            boxShadow:
              "inset 0 -1px 0 rgba(255,255,255,0.9), 0 2px 4px rgba(0,0,0,0.3)",
          }}
        />
      </div>

      {children}
    </div>
  );
}

/** 그림 책상 윗변 — 위에서 70% */
const DESK_TOP = 0.7;
/** 사진 아래 빈 칸을 채울 때 늘려 쓰는 사진 맨 아래 띠의 두께(사진 높이 대비) */
const STRIP = 0.03;

/**
 * 16:9 배경 사진의 책상 모서리(위에서 deskLine 비율)를 화면 위에서 70%에 맞추는 배치.
 * 사진 높이 = max(가로를 채우는 높이, 모서리 위쪽이 화면 위까지 닿는 높이)
 */
function deskLayout(deskLine: number): { photo: CSSProperties; extension: CSSProperties } {
  const h = `max(100cqw * 9 / 16, ${(DESK_TOP / deskLine).toFixed(4)} * 100cqh)`;
  const top = `calc(${DESK_TOP * 100}cqh - ${deskLine} * ${h})`;
  const bottom = `calc(${top} + ${h})`;
  const rest = `max(0px, 100cqh - ${bottom})`;
  const width = `calc(${h} * 16 / 9)`;
  return {
    photo: { top, width, height: h },
    extension: {
      top: bottom,
      bottom: 0,
      width,
      // 남는 칸 높이 = 사진 맨 아래 STRIP만큼을 늘린 크기
      backgroundSize: `100% max(1px, calc(${rest} / ${STRIP}))`,
    },
  };
}
