import Link from "next/link";
import type { CSSProperties } from "react";
import { fmtDate, sermonMeta, sermonPhoto, sermons, seriesList, seriesMessages, seriesPeriod, type Series, type Sermon } from "@/data/sermons";
import { Eyebrow, Mk, MoreLink } from "@/components/common/Heading";
import { Photo } from "@/components/common/Photo";
import CopyButton from "@/components/common/CopyButton";
import { SeriesCover } from "@/components/common/SeriesCard";
import SeriesShelf, { SERIES_COLORS, SeriesCardBody, seriesCardClass } from "@/components/sermon/SeriesShelf";
import YouTubePlayer from "@/components/common/YouTubePlayer";

/** 현재 위치 (홈 › 주일 설교 › 시리즈 › 설교 제목) */
function Crumb({ series, sermon }: { series: Series | null; sermon: Sermon | null }) {
  return (
    <nav className="crumb" aria-label="현재 위치">
      <Link href="/">홈</Link>
      <span>›</span>
      <Link href="/sermon/">주일 설교</Link>
      {series && (
        <>
          <span>›</span>
          <Link href={`/sermon/series/${series.id}/`}>{series.title}</Link>
        </>
      )}
      {sermon && (
        <>
          <span>›</span>
          <b>{sermon.title}</b>
        </>
      )}
    </nav>
  );
}

/**
 * 설교 보기 화면 — 설교 상세( /sermon/설교id/ )와 시리즈 상세( /sermon/series/시리즈id/ )가 함께 씁니다.
 * 시리즈에 속한 설교면 위에 시리즈 표지 배너가 붙고, 재생목록이 그 시리즈로 바뀝니다.
 * 스타일: src/styles/pages/sermon-watch.css
 */
export default function WatchView({ sermon, series }: { sermon: Sermon | null; series: Series | null }) {
  const queue = series ? seriesMessages(series) : sermons;
  const seriesIdx = series ? Math.max(0, seriesList.findIndex((x) => x.id === series.id)) : 0;
  const tint = SERIES_COLORS[seriesIdx % SERIES_COLORS.length];

  return (
    <>
      {series && (
        <section className="shero2">
          {/* 배경빛 — 설교 시리즈 카드와 같은 색 */}
          <div className="shbg shtint" aria-hidden="true" style={{ "--c1": tint[0], "--c2": tint[1] } as CSSProperties} />
          <div className="wrap wide">
            <Crumb series={series} sermon={sermon} />
            <div className="shgrid">
              {/* 메인 이미지 — 설교 시리즈 목록에서 누른 카드와 같은 모양 (스타일: sermon-watch.css 의 .shcover .ss-card) */}
              <div className="shcover rv">
                <div className={seriesCardClass(seriesIdx, queue.length)}>
                  <SeriesCardBody se={series} i={seriesIdx} />
                </div>
              </div>
              <div className="shinfo rv" style={{ "--d": ".1s" } as CSSProperties}>
                <span className="kicker">Sermon series</span>
                <h1>{series.title}</h1>
                <p className="period">{seriesPeriod(queue)}</p>
                <p className={series.description ? "desc" : "desc tbd"}>{series.description || "시리즈 소개 문구가 들어갈 자리입니다."}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className={series ? "watchpg has-sh" : "watchpg"}>
        <div className="wrap wide">
          {!series && <Crumb series={null} sermon={sermon} />}

          <div className="wgrid">
            <div className="wmain">
              {sermon ? (
                <YouTubePlayer sermon={sermon} size="big" />
              ) : (
                <div className="yt big empty">
                  {series && (
                    <div className="bg">
                      <SeriesCover series={series} />
                    </div>
                  )}
                  <div className="vstate">
                    <b>아직 등록된 설교 영상이 없습니다</b>
                    <small>설교를 등록하면 최신 회차부터 재생됩니다.</small>
                  </div>
                </div>
              )}
              {sermon && (
                <div className="winfo">
                  <div className="wmeta">
                    <p className="meta">{sermonMeta(sermon)}</p>
                    <div className="wact">
                      <CopyButton className="btn ghost" text={`${sermon.title} | 주내힘교회 주일설교 ${fmtDate(sermon.date)}`} label="공유" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 재생목록 */}
            <aside className="wq" data-comp="Playlist">
              <div className="wqh">
                <small>{series ? "시리즈 재생목록" : "최신 설교"}</small>
                <b>{series ? series.title : "주일 설교"}</b>
                <span>{queue.length}편</span>
              </div>
              <div className="wql">
                {queue.length ? (
                  queue.map((x, i) => (
                    <Link className={x === sermon ? "wqi on" : "wqi"} href={`/sermon/${x.id}/`} key={x.id}>
                      <span className="n">{x === sermon ? "▶" : i + 1}</span>
                      <div className="th">
                        <Photo name={sermonPhoto(x)} />
                      </div>
                      <span>
                        <b>{x.title}</b>
                        <small>{fmtDate(x.date)}</small>
                      </span>
                    </Link>
                  ))
                ) : (
                  <div className="empty">등록된 설교가 없습니다.</div>
                )}
              </div>
            </aside>
          </div>

          {/* 다른 시리즈 */}
          <div className="sec-head" style={{ margin: "72px 0 24px" }}>
            <div>
              <Eyebrow>Sermon series</Eyebrow>
              <h2 style={{ fontSize: "clamp(24px,3vw,32px)" }}>
                <Mk>설교 시리즈</Mk>
              </h2>
            </div>
            <MoreLink href="/sermon/">주일 설교 홈</MoreLink>
          </div>
          {/* 주일 설교 화면의 설교 시리즈와 같은 카드로 7개 모두 — 지금 보는 시리즈에는 표시가 붙습니다 */}
          <div className="wseries">
            <SeriesShelf current={series?.id} />
          </div>
        </div>
      </section>
    </>
  );
}
