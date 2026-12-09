"use client";

/**
 * 설교 유튜브 영상 틀 — 한 번에 하나만 재생
 * 어느 영상이든 재생이 시작되면, 페이지 안의 다른 설교 영상(.yt-solo)은 모두 일시정지합니다.
 * (유튜브 IFrame API 의 postMessage 사용 — 주소에 enablejsapi=1 필요)
 * 맨 위 배경 영상(HeroVideoBg, 소리 없는 장식 영상)은 대상이 아닙니다.
 */

let installed = false;

function install() {
  if (installed || typeof window === "undefined") return;
  installed = true;
  window.addEventListener("message", (e: MessageEvent) => {
    try {
      if (!/youtube(-nocookie)?\.com$/.test(new URL(e.origin).hostname)) return;
      const d = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
      const state = d?.info?.playerState ?? (d?.event === "onStateChange" ? d.info : undefined);
      if (state !== 1) return; // 1 = 재생 중
      document.querySelectorAll<HTMLIFrameElement>("iframe.yt-solo").forEach((f) => {
        if (f.contentWindow && f.contentWindow !== e.source) {
          f.contentWindow.postMessage(JSON.stringify({ event: "command", func: "pauseVideo", args: [] }), "*");
        }
      });
    } catch {
      /* 유튜브가 아닌 메시지는 무시 */
    }
  });
}

export default function YtFrame({ src, title }: { src: string; title: string }) {
  install();
  return (
    <iframe
      className="yt-solo"
      src={`${src}&enablejsapi=1`}
      title={title}
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen
      onLoad={(e) => {
        // 재생 상태를 알려 달라고 유튜브 플레이어에 등록
        try {
          e.currentTarget.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: title }), "*");
        } catch {
          /* 무시 */
        }
      }}
    />
  );
}
