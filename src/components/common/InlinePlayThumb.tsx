"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import type { Sermon } from "@/data/sermons";
import YouTubePlayer from "./YouTubePlayer";
import FullscreenButton from "./FullscreenButton";
import { claimPlay, releasePlay } from "./soloPlay";

/* 한 번에 하나만 재생: 다른 썸네일이나 최신 설교 큰 화면이 재생되면 이것은 썸네일로 되돌아감 (soloPlay.ts) */

/**
 * 설교 썸네일 — 누르면 그 자리에서 바로 재생됩니다.
 * className: 썸네일 틀의 클래스 (예: "th", "zoom pth")
 */
export default function InlinePlayThumb({ sermon, className, children }: { sermon: Sermon; className: string; children: ReactNode }) {
  const [playing, setPlaying] = useState(false);

  const stop = useCallback(() => setPlaying(false), []);
  useEffect(() => () => releasePlay(stop), [stop]);

  const play = () => {
    claimPlay(stop);
    setPlaying(true);
  };

  if (playing) {
    return (
      <div className={`${className} playing`} data-iplay={sermon.id} tabIndex={0} aria-label={`${sermon.title} 재생`}>
        <div className="iplay">
          <YouTubePlayer sermon={sermon} size="mini" autoplay />
          <FullscreenButton className="ifs" label="전체 화면으로 보기" />
        </div>
      </div>
    );
  }

  return (
    <div
      className={className}
      data-iplay={sermon.id}
      role="button"
      tabIndex={0}
      aria-label={`${sermon.title} 재생`}
      onClick={play}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          play();
        }
      }}
    >
      {children}
    </div>
  );
}
