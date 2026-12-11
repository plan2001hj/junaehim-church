import Link from "next/link";
import type { CSSProperties } from "react";
import { photos } from "@/data/photos";
import { fmtDate, sermonMeta, sermons, seriesList, youtubeWatchUrl } from "@/data/sermons";
import { Eyebrow, Mk } from "@/components/common/Heading";
import LatestPlayer from "@/components/sermon/LatestPlayer";
import SeriesShelf from "@/components/sermon/SeriesShelf";
import SermonArchive from "@/components/sermon/SermonArchive";

export const metadata = { title: "주일 설교 | 주내힘교회" };

/** 맨 위 배경 사진. 여러 장을 넣으면 번갈아 나옵니다. (배경 영상 재생은 뺐습니다) */
const HERO_BACKGROUNDS = [photos.worship_hero3];

/* 주일 설교 페이지 ( /sermon/ ) — 스타일: src/styles/pages/sermon.css */
export default function SermonPage() {
  const latest = sermons[0];

  return (
    <>
      {/* 맨 위: 이번 주 설교 */}
      <section className="vhero fs whero svhero">
        <div className={HERO_BACKGROUNDS.length > 1 ? "bg vbg" : "bg vbg one"} data-plx=".2" aria-hidden="true">
          {HERO_BACKGROUNDS.map((src, i) => (
            <img key={src} src={src} alt="" style={{ "--i": i } as CSSProperties} />
          ))}
        </div>
        <div className="shade" aria-hidden="true" />
        {/* 핸드폰에서만 보이는 빛 십자가 — 메인 배너와 같은 모양 (스타일: sermon.css 의 .svcross) */}
        <div className="svcross" aria-hidden="true" />
        <div className="wrap" data-fade="">
          <div className="slogan">Latest · {fmtDate(latest.date)}</div>
          {/* 설교 제목을 두 줄로 — 낱말 수의 절반에서 나누고, 둘째 줄은 다른 페이지 제목처럼 강조색(em) */}
          {(() => {
            const words = latest.title.split(" ");
            const cut = Math.max(1, Math.floor(words.length / 2));
            const [l1, l2] = [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
            return (
              <h1 className="svtitle">
                <span className="ln">
                  <span>{l1}</span>
                </span>
                {l2 && (
                  <span className="ln">
                    <span>
                      <em>{l2}</em>
                    </span>
                  </span>
                )}
              </h1>
            );
          })()}
          <p>{sermonMeta(latest)}</p>
          <div className="acts">
            <Link className="sfs-cta" href="/sermon/#latest">
              <span className="pi" aria-hidden="true" />
              설교 보기
            </Link>
            <a className="ytbtn" href={youtubeWatchUrl(latest)} target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8z" fill="#ff0033" />
                <path d="M9.8 15.1 15.6 12 9.8 8.9z" fill="#fff" />
              </svg>
              YouTube
            </a>
          </div>
        </div>
      </section>

      <LatestPlayer />

      {/* 설교 시리즈 */}
      <section className="sec" id="series-sec">
        <div className="wrap">
          <div className="sec-head rv">
            <div>
              <Eyebrow>Sermon series</Eyebrow>
              <h2>
                <Mk>설교 시리즈</Mk>
              </h2>
            </div>
            <span className="cnt2">{seriesList.length}개 시리즈</span>
          </div>
          <SeriesShelf />
        </div>
      </section>

      <SermonArchive />
    </>
  );
}
