import { fmtDate, sermonPhoto, type Sermon } from "@/data/sermons";
import { Photo } from "./Photo";
import FullscreenButton from "./FullscreenButton";

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={d} />
  </svg>
);

/**
 * 설교 플레이어
 * - 유튜브 ID 가 있으면 실제 유튜브 영상(iframe)
 * - 없으면 썸네일 위에 재생 막대를 얹은 대체 화면
 * size: "big" = 큰 플레이어 / "mini" = 썸네일 자리 재생
 */
export default function YouTubePlayer({ sermon, size = "", autoplay = false }: { sermon: Sermon; size?: "big" | "mini" | ""; autoplay?: boolean }) {
  if (sermon.youtubeId) {
    return (
      <div className={`yt real ${size}`}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${sermon.youtubeId}?rel=0&playsinline=1&modestbranding=1${autoplay ? "&autoplay=1" : ""}`}
          title={sermon.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className={`yt ${size}`}>
      <div className="bg">
        <Photo name={sermonPhoto(sermon)} />
      </div>
      <div className="yttop">
        <b>{sermon.title}</b>
        <small>{fmtDate(sermon.date)}</small>
      </div>
      <div className="eq" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="ytbar">
        <div className="ytprog">
          <i />
        </div>
        <div className="ytctl">
          <Icon d="M8 5v14M16 5v14" />
          <Icon d="M5 9v6h4l5 4V5L9 9z" />
          <span className="ytt">0:00 / --:--</span>
          <span className="sp" />
          <Icon d="M4 6h16v12H4zM7 15h4" />
          <Icon d="M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8M12 2v3M12 19v3M2 12h3M19 12h3" />
          <FullscreenButton className="ytfs" label="전체 화면" />
        </div>
      </div>
    </div>
  );
}
