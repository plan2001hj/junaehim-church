"use client";

import { useState } from "react";

/** 배경 영상 위 "재생 중" 배지 + 소리 켜기/끄기 버튼 */
export default function LiveBadge({ label }: { label: string }) {
  const [sound, setSound] = useState<boolean | null>(null);

  const text = sound === null ? label : sound ? "설교 영상 재생 중 · 소리 켜짐" : "설교 영상 재생 중 · 음소거";

  return (
    <>
      <div className="vlive" aria-hidden="true">
        <i />
        {text}
      </div>
      <button className="vmute" data-vmute="" aria-label={sound ? "소리 끄기" : "소리 켜기"} aria-pressed={!!sound} onClick={() => setSound(!sound)}>
        <svg viewBox="0 0 24 24">
          <path d="M4 9v6h4l5 4V5L8 9z" />
          <path className="x" d="M16 9l5 6M21 9l-5 6" />
          <path className="w" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" />
        </svg>
      </button>
    </>
  );
}
