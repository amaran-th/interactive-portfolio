"use client";

import { ChevronDown, Maximize2, Play, X } from "lucide-react";
import { useRef, useState } from "react";

/**
 * 접었다 펴는 YouTube 영상. 펼쳤을 때만 iframe을 붙이고(youtube-nocookie),
 * '크게 보기'는 <dialog> 모달로 더 크게 연다.
 */
export default function VideoToggle({
  id,
  title,
}: {
  id: string;
  title: string;
}) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [modal, setModal] = useState(false);
  const src = `https://www.youtube-nocookie.com/embed/${id}`;

  const openModal = () => {
    setModal(true);
    dialog.current?.showModal();
  };
  const closeModal = () => {
    dialog.current?.close();
  };

  return (
    <div className="mt-3 rounded-lg border border-white/10">
      <div className="flex items-center gap-2 px-3 py-2">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex min-w-0 flex-1 items-center gap-2 text-left text-xs text-gray-300 transition-colors hover:text-white"
        >
          <Play className="size-3.5 shrink-0 text-red-400" />
          <span className="truncate">{title}</span>
          <ChevronDown
            className={`ml-auto size-3.5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>
        <button
          type="button"
          onClick={openModal}
          title="크게 보기"
          aria-label="영상 크게 보기"
          className="shrink-0 rounded-md p-1 text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
        >
          <Maximize2 className="size-3.5" />
        </button>
      </div>
      {open && !modal ? (
        <div className="aspect-video border-t border-white/10">
          <iframe
            src={src}
            title={title}
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="size-full rounded-b-lg"
          />
        </div>
      ) : null}

      <dialog
        ref={dialog}
        onClose={() => setModal(false)}
        onClick={(e) => {
          // 바깥(배경)을 누르면 닫는다
          if (e.target === e.currentTarget) closeModal();
        }}
        data-keep-dark
        className="m-auto w-[min(1100px,92vw)] rounded-xl border border-white/10 bg-gray-950 p-0 text-white backdrop:bg-black/70"
      >
        <div className="flex items-center gap-3 px-4 py-3">
          <p className="min-w-0 flex-1 truncate text-sm">{title}</p>
          <button
            type="button"
            onClick={closeModal}
            aria-label="닫기"
            className="rounded-md p-1 text-gray-400 hover:bg-white/10 hover:text-white"
          >
            <X className="size-4" />
          </button>
        </div>
        {modal ? (
          <div className="aspect-video">
            <iframe
              src={`${src}?autoplay=1`}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="size-full"
            />
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
