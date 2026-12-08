"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const Chevron = ({ dir }: { dir: -1 | 1 }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={dir < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
  </svg>
);

/**
 * 가로 슬라이드 — 좌우 화살표 + 가로 스크롤
 * className      : 바깥 틀 (기본 "pcar", 시리즈용은 "pcar scar")
 * trackClassName : 카드가 놓이는 줄 (예: "spast", "spast ctrack s2row")
 */
export default function Carousel({
  className = "pcar",
  trackClassName,
  trackId,
  prevLabel,
  nextLabel,
  children,
}: {
  className?: string;
  trackClassName: string;
  trackId: string;
  prevLabel: string;
  nextLabel: string;
  children: ReactNode;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(false);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      setAtStart(el.scrollLeft < 4);
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    };
    el.addEventListener("scroll", update, { passive: true });
    const raf = requestAnimationFrame(update);
    return () => {
      el.removeEventListener("scroll", update);
      cancelAnimationFrame(raf);
    };
  }, []);

  const move = (dir: -1 | 1) => {
    const el = track.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className={className}>
      <button className="arr" aria-label={prevLabel} disabled={atStart} onClick={() => move(-1)}>
        <Chevron dir={-1} />
      </button>
      <div className={trackClassName} id={trackId} ref={track}>
        {children}
      </div>
      <button className="arr" aria-label={nextLabel} disabled={atEnd} onClick={() => move(1)}>
        <Chevron dir={1} />
      </button>
    </div>
  );
}
