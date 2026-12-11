import Link from "next/link";
import type { CSSProperties } from "react";
import { fmtDate, sermonPhoto, sermons, seriesList, seriesMessages, type Series, type Sermon } from "@/data/sermons";
import { Eyebrow, Mk } from "@/components/common/Heading";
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

/** 영상 아래 설교 정보 — 주일 설교의 '최신 설교' 와 같은 모양 (분류 · 제목 · 날짜/본문/설교 · 버튼) */
function WatchInfo({ sermon, series, onSeriesPage }: { sermon: Sermon; series: Series | null; onSeriesPage: boolean }) {
  const facts = [
    ["날짜", fmtDate(sermon.date)],
    ["본문", sermon.scripture],
    ["설교", sermon.preacher],
  ].filter((x): x is [string, string] => Boolean(x[1]));
  return (
    <div className="hi2">
      <div className="hi2-top">
        {series ? (
          <Link className="tag" href={`/sermon/series/${series.id}/`}>
            {series.title} 시리즈
          </Link>
        ) : (
          <span className="tag">{sermon.category}</span>
        )}
        <span className="hi2-date">{fmtDate(sermon.date)}</span>
      </div>
      <h2>{sermon.title}</h2>
      <div className="hi2-foot">
        <dl className="hi2-facts">
          {facts.map(([k, v]) => (
            <div key={k} data-k={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <div className="hi2-acts">
          <CopyButton className="hi2-play hi2-share" text={`${sermon.title} | 주내힘교회 주일설교 ${fmtDate(sermon.date)}`} label="공유하기" />
          {onSeriesPage ? (
            <Link className="hmore" href={`/sermon/${sermon.id}/`}>
              설교 자세히 보기 <i>→</i>
            </Link>
          ) : (
            <Link className="hmore" href="/sermon/#archive">
              전체 설교 보기 <i>→</i>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * 설교 보기 화면 — 설교 상세( /sermon/설교id/ )와 시리즈 상세( /sermon/series/시리즈id/ )가 함께 씁니다.
 * 시리즈에 속한 설교면 위에 시리즈 표지 배너가 붙고, 재생목록이 그 시리즈로 바뀝니다.
 * 영상 · 재생목록 칸은 주일 설교 페이지의 '최신 설교'(.swhero) 와 같은 모양 · 같은 폭(1240px)을 씁니다.
 * 스타일: src/styles/pages/sermon-watch.css (+ sermon.css 의 .swhero)
 */
export default function WatchView({ sermon, series, seriesPage = false }: { sermon: Sermon | null; series: Series | null; seriesPage?: boolean }) {
  const queue = series ? seriesMessages(series) : sermons;
  const seriesIdx = series ? Math.max(0, seriesList.findIndex((x) => x.id === series.id)) : 0;
  const tint = SERIES_COLORS[seriesIdx % SERIES_COLORS.length];
  const onSeriesPage = seriesPage && Boolean(series);
  const first = queue[queue.length - 1];
  const last = queue[0];

  return (
    <>
      {series && (
        <section className="shero2">
          {/* 배경빛 — 설교 시리즈 카드와 같은 색 */}
          <div className="shbg shtint" aria-hidden="true" style={{ "--c1": tint[0], "--c2": tint[1] } as CSSProperties} />
          <div className="wrap">
            <Crumb series={series} sermon={onSeriesPage ? null : sermon} />
            <div className="shgrid">
              {/* 메인 이미지 — 설교 시리즈 목록에서 누른 카드와 같은 모양 (스타일: sermon-watch.css 의 .shcover .ss-card) */}
              <div className="shcover rv">
                <div className={seriesCardClass(seriesIdx, queue.length)}>
                  <SeriesCardBody se={series} i={seriesIdx} />
                </div>
              </div>
              <div className="shinfo rv" style={{ "--d": ".1s" } as CSSProperties}>
                <Eyebrow>Sermon series</Eyebrow>
                <h1>{series.title}</h1>
                <p className={series.description ? "desc" : "desc tbd"}>{series.description || "시리즈 소개 문구가 들어갈 자리입니다."}</p>
                {/* 한눈에 보는 시리즈 정보 — 설교 수 · 기간 */}
                <dl className="shstats">
                  <div>
                    <dt>설교</dt>
                    <dd>
                      <b>{queue.length}</b>편
                    </dd>
                  </div>
                  <div>
                    <dt>기간</dt>
                    <dd>{queue.length ? (first === last ? fmtDate(first.date) : `${fmtDate(first.date)} – ${fmtDate(last.date)}`) : "준비 중"}</dd>
                  </div>
                </dl>
                <div className="shacts">
                  {last && (
                    <a className="hi2-play" href="#watch">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M8 5.5v13l11-6.5z" />
                      </svg>
                      {onSeriesPage ? "최신 회차 보기" : "설교 보기"}
                    </a>
                  )}
                  <Link className="hmore" href="/sermon/#series-sec">
                    설교 시리즈 전체 <i>→</i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 영상 + 재생목록 — 주일 설교 '최신 설교' 와 같은 모양 */}
      <section className={series ? "swhero watchx has-sh" : "swhero watchx"} id="watch">
        <div className="wrap">
          {!series && <Crumb series={null} sermon={sermon} />}
          <div className="swhead rv">
            <Eyebrow>{series ? "Series playlist" : "Sermon"}</Eyebrow>
            <h2>{series ? "시리즈 설교" : "설교 보기"}</h2>
          </div>

          <div className="swgrid">
            <div className="swmain rv">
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
                <div className="hinfo">
                  {/* 영상의 색이 제목 칸으로 번져 내려오는 배경 (스타일: sermon.css 의 .hamb) */}
                  <div className="hamb" aria-hidden="true">
                    <Photo name={sermonPhoto(sermon)} />
                  </div>
                  <WatchInfo sermon={sermon} series={series} onSeriesPage={onSeriesPage} />
                </div>
              )}
            </div>

            {/* 재생목록 — 누르면 그 설교의 상세 페이지로 이동 */}
            <aside className="wq hq rv" style={{ "--d": ".1s" } as CSSProperties} data-comp="Playlist">
              <div className="wqh">
                <small>Playlist</small>
                <b>{series ? series.title : "최신 설교"}</b>
                <span>{series ? `${queue.length}편` : `최근 ${Math.min(queue.length, 15)}편`}</span>
              </div>
              <div className="wql">
                {queue.length ? (
                  (series ? queue : queue.slice(0, 15)).map((x, i) => {
                    const on = x === sermon;
                    return (
                      <Link className={on ? "wqi on" : "wqi"} href={`/sermon/${x.id}/`} key={x.id} aria-current={on ? "page" : undefined}>
                        <span className="n">{String(i + 1).padStart(2, "0")}</span>
                        <div className="th">
                          <Photo name={sermonPhoto(x)} />
                          {on && (
                            <span className="eq" aria-hidden="true">
                              <i />
                              <i />
                              <i />
                            </span>
                          )}
                        </div>
                        <span>
                          <b>{x.title}</b>
                          <small>
                            {on ? <em>지금 보는 설교</em> : fmtDate(x.date)}
                            {x.scripture && <span>{x.scripture}</span>}
                          </small>
                        </span>
                      </Link>
                    );
                  })
                ) : (
                  <div className="empty">등록된 설교가 없습니다.</div>
                )}
              </div>
              <Link className="hqmore" href="/sermon/#archive">
                전체 설교 {sermons.length}편 보기 <i>→</i>
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {/* 다른 설교 시리즈 — 주일 설교 페이지의 '설교 시리즈' 칸과 같은 모양 · 같은 크기 */}
      <section className="sec wseries-sec">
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
          {/* 지금 보는 시리즈에는 표시가 붙습니다 */}
          <div className="wseries">
            <SeriesShelf current={series?.id} />
          </div>
        </div>
      </section>
    </>
  );
}
