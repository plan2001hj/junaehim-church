"use client";

import { useEffect, useState } from "react";
import { heroVideo } from "@/data/sermons";

/**
 * 주일 설교 맨 위 배경 영상 — 유튜브 구간 반복(음소거·자동재생)
 * 실제로 재생이 시작됐을 때만 보이고(.ytbg.on), 그 전이나 차단된 경우엔 뒤의 사진이 보입니다.
 * 영상·구간은 src/data/sermons.ts 의 heroVideo 에서 바꿉니다.
 */
export default function HeroVideoBg() {
  const [show, setShow] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setShow(true);
    const onMessage = (e: MessageEvent) => {
      try {
        if (!/youtube(-nocookie)?\.com$/.test(new URL(e.origin).hostname)) return;
        const d = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
        if (d?.info?.playerState === 1) setStarted(true);
      } catch {
        /* 유튜브가 아닌 메시지는 무시 */
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  if (!show) return null;
  const v = heroVideo;
  const query = `autoplay=1&mute=1&controls=0&disablekb=1&fs=0&iv_load_policy=3&modestbranding=1&playsinline=1&rel=0&loop=1&playlist=${v.id}&start=${v.start}&end=${v.end}&enablejsapi=1`;

  return (
    <div className={started ? "ytbg on" : "ytbg"}>
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${v.id}?${query}`}
        title="주내힘교회 예배 영상"
        allow="autoplay; encrypted-media; picture-in-picture"
        tabIndex={-1}
        loading="eager"
        onLoad={(e) => {
          try {
            e.currentTarget.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: "herobg" }), "*");
          } catch {
            /* 무시 */
          }
        }}
      />
    </div>
  );
}
