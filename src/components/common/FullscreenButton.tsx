"use client";

import type { MouseEvent } from "react";

/** 가장 가까운 플레이어(.iplay 또는 .yt)를 전체 화면으로 */
export default function FullscreenButton({ className, label }: { className: string; label: string }) {
  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const box = e.currentTarget.closest(".iplay") || e.currentTarget.closest(".yt");
    if (!box) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else box.requestFullscreen?.();
  };

  return (
    <button className={className} data-fs="" aria-label={label} onClick={toggle}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
      </svg>
    </button>
  );
}
