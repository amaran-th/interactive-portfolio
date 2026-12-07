"use client";

import { useEffect, useState } from "react";
import DialogueBox, { VnButton } from "./DialogueBox";
import { tr } from "./lang";
import { C, headline, IconSkip, Photo, RoomPlaceholder } from "./look";

type Line = { text: string; choice?: { yes: string; no: string } };

const OPENING_KO: Line[] = [
  { text: "당신은 면접을 앞두고 있습니다..." },
  { text: "긴장되시나요?", choice: { yes: "그렇다면 저희가 도와드리겠습니다!", no: "멋지네요! 그래도 저희가 도움이 되었으면 좋겠습니다." } },
];

const OPENING_JA: Line[] = [
  { text: "あなたは面接を控えています..." },
  {
    text: "緊張していますか？",
    choice: { yes: "それなら、私たちがお手伝いします！", no: "素晴らしいですね！それでも、少しでもお役に立てればうれしいです。" },
  },
];

const REST_JA: Line[] = [
  {
    text: "開発者の予算の都合で、リアルな3D空間を作ったり、AIが質問を作ったり映像を分析したりといった高度な技術はありません。\n(でも無料です！)",
  },
  { text: "事前設定では、模擬面接室の背景や面接官の顔・年齢・性別・声などをあらかじめ決められます。\n(名前もつけられますよ！)" },
  { text: "それから、面接官がする質問も事前に設定してください。" },
  { text: "マイクとカメラのテストをして、模擬面接の様子を録画するかどうかも選べます。" },
  { text: "事前設定を終えて模擬面接室に移動すると、面接官があなたを待っています！" },
];

const REST_KO: Line[] = [
  {
    text: "개발자의 예산 이슈로 인해 실제같은 3D 환경을 만들어준다든지, AI가 질문을 만들어 주거나 영상을 분석해준다든지 하는 고도의 기술은 없습니다.\n(하지만 무료랍니다!)",
  },
  { text: "사전셋팅에서는 모의면접실의 배경, 면접관의 얼굴과 나이, 성별, 목소리, 복장 등을 미리 설정할 수 있어요.\n(이름도 지어줄 수 있답니다!)" },
  { text: "그리고 면접관이 던질 질문을 미리 설정해주셔야 해요." },
  { text: "마이크 및 카메라 테스트와 함께 모의면접 과정을 녹화할지 여부를 선택할 수 있어요." },
  { text: "사전셋팅을 마치고 모의면접실로 이동하면, 면접관이 당신을 기다리고 있을거에요!" },
];

/** 처음 들어왔을 때 재생하는 비주얼 노벨식 프롤로그. 건너뛸 수 있다 */
export default function Prologue({ onDone }: { onDone: () => void }) {
  const [lines, setLines] = useState<Line[]>(() => tr(OPENING_KO, OPENING_JA));
  const [index, setIndex] = useState(0);
  const line = lines[index];
  const waitingChoice = !!line.choice && index === lines.length - 1;

  const advance = () => {
    if (waitingChoice) return;
    if (index + 1 < lines.length) setIndex(index + 1);
    else onDone();
  };

  const choose = (answer: string) => {
    setLines([...lines, { text: answer }, ...tr(REST_KO, REST_JA)]);
    setIndex(index + 1);
  };

  // Space·Enter는 대사창이 받고, Esc는 어디서든 건너뛴다
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onDone();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onDone]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-black">
      <Photo
        srcs={[]}
        alt=""
        className="absolute inset-0 opacity-60"
        imgClassName="h-full w-full object-cover blur-[2px]"
        fallback={<RoomPlaceholder />}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.7))]" />

      <button
        type="button"
        onClick={onDone}
        className={`${headline} absolute top-3 right-3 z-20 inline-flex items-center gap-1 border-[3px] border-black px-3 py-1 text-sm text-black`}
        style={{ background: C.yellow, boxShadow: "3px 3px 0 #000" }}
      >
        {tr("건너뛰기", "スキップ")} <IconSkip />
      </button>

      <p className="absolute top-4 left-4 z-10 text-xs font-bold text-white/70">
        {index + 1} / 8
      </p>

      <div className="absolute inset-x-0 bottom-0 z-10 p-4 pb-6 sm:p-8">
        <DialogueBox
          key={index}
          text={line.text}
          onAdvance={advance}
          actions={
            waitingChoice && line.choice ? (
              <>
                <VnButton onClick={() => choose(line.choice!.yes)}>{tr("네", "はい")}</VnButton>
                <VnButton tone="white" onClick={() => choose(line.choice!.no)}>
                  {tr("아니오", "いいえ")}
                </VnButton>
              </>
            ) : undefined
          }
        />
      </div>
    </div>
  );
}
