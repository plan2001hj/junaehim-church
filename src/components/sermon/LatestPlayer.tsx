"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { fmtDate, sermonPhoto, sermons, seriesOf, type Sermon } from "@/data/sermons";
import { Eyebrow } from "@/components/common/Heading";
import { Photo } from "@/components/common/Photo";
import type { PhotoName } from "@/data/photos";
import YouTubePlayer from "@/components/common/YouTubePlayer";
import { claimPlay, releasePlay } from "@/components/common/soloPlay";

/** 플레이어 아래 설교 정보 — 분류 · 제목 · (날짜 / 본문 / 설교자) · 버튼 */
function PlayerInfo({ sermon, started, onPlay }: { sermon: Sermon; started: boolean; onPlay: () => void }) {
  const series = seriesOf(sermon);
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
        {/* 핸드폰에서만 보이는 날짜 (분류 옆) — 아래 날짜 칸은 핸드폰에서 숨김 (sermon.css 의 .hi2-date) */}
        <span className="hi2-date">{fmtDate(sermon.date)}</span>
        {started && (
          <span className="hi2-now">
            <i aria-hidden="true" />
            재생 중
          </span>
        )}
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
        {!started && (
          <button className="hi2-play" type="button" onClick={onPlay}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5.500v13l11-6.500z" />
            </svg>
            설교 재생
          </button>
        )}
        <Link className="hmore" href={`/sermon/${sermon.id}/`}>
          설교 자세히 보기 <i>→</i>
        </Link>
      </div>
      </div>
    </div>
  );
}

/* 최신 설교 큰 화면에 처음 보이는 대표 사진 — src/data/photos.ts 의 이름으로 바꿉니다 */
const POSTER: PhotoName = "hb4b02";
/** 가장 최근 설교(마지막 때 이렇게 기도하라)의 목록 사진 — public/images/site/photo_sth_new1b.jpg */
const FIRST_THUMB: PhotoName = "sth_new1";

/* 주일 설교 · 최신 설교 (큰 플레이어 + 오른쪽 재생목록) — 스타일: src/styles/pages/sermon.css */
export default function LatestPlayer() {
  const recent = sermons.slice(0, 15);
  /* 재생목록 순서: 최근 4·5번째 설교를 맨 위(01·02)로 올리고, 나머지는 원래 순서대로 이어 붙임.
     원래(최신순)로 되돌리려면 PIN_TOP 을 [] 로 바꾸면 됩니다. */
  const PIN_TOP = [3, 4];
  const queue = [...PIN_TOP.map((i) => recent[i]), ...recent.filter((_, i) => !PIN_TOP.includes(i))];
  // 재생목록 01번과 03번 자리 맞바꿈 → 01 마지막 때 이렇게 기도하라 · 03 나의 아이덴티티! (되돌리려면 이 줄을 지우면 됨)
  [queue[0], queue[2]] = [queue[2], queue[0]];
  // 처음에 보이는(지금 보는) 설교: 가장 최근 설교 '마지막 때 이렇게 기도하라' (recent[0])
  const [current, setCurrent] = useState(recent[0]);
  // 처음에는 대표 사진(POSTER)을 보여 주고, 누르면 그 자리에서 영상이 재생됩니다.
  const [started, setStarted] = useState(false);
  const player = useRef<HTMLDivElement>(null);
  /* 한 번에 하나만 재생 — 큰 화면이 재생되면 아래 썸네일 재생은 멈추고,
     썸네일이 재생되면 큰 화면은 대표 사진으로 돌아감 (soloPlay.ts) */
  const stop = useCallback(() => setStarted(false), []);
  useEffect(() => {
    if (started) claimPlay(stop);
  }, [started, current, stop]);
  useEffect(() => () => releasePlay(stop), [stop]);

  const play = (s: Sermon) => {
    setCurrent(s);
    setStarted(true);
    if (matchMedia("(max-width:900px)").matches) {
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      player.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    }
  };

  const toArchive = () => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("archive")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <section className="swhero" id="latest">
      <div className="wrap">
        <div className="swhead rv">
          <Eyebrow>Latest</Eyebrow>
          <h2>최신 설교</h2>
        </div>
        <div className="swgrid">
          <div className="swmain rv">
            <div id="heroPlayer" ref={player}>
              {started ? (
                <YouTubePlayer sermon={current} size="big" autoplay key={current.id} />
              ) : (
                <button className="lposter" type="button" onClick={() => setStarted(true)} aria-label={`${current.title} 재생`}>
                  <Photo name={POSTER} />
                  <span className="lp-play" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M8 5.5v13l11-6.5z" />
                    </svg>
                  </span>
                </button>
              )}
            </div>
            <div className="hinfo" id="heroInfo">
              {/* 영상의 색이 제목 칸으로 번져 내려오는 배경 (스타일: sermon.css 의 .hamb) */}
              <div className="hamb" aria-hidden="true">
                <Photo name={started ? sermonPhoto(current) : POSTER} />
              </div>
              <PlayerInfo sermon={current} started={started} onPlay={() => setStarted(true)} />
            </div>
          </div>

          <aside className="wq hq rv" style={{ "--d": ".1s" } as CSSProperties} data-comp="AllSermonsQueue">
            <div className="wqh">
              <small>Playlist</small>
              <b>재생목록</b>
              <span>최근 {queue.length}편</span>
            </div>
            <div className="wql">
              {queue.map((s, i) => {
                const on = s === current;
                return (
                  <button className={on ? "wqi on" : "wqi"} onClick={() => play(s)} key={s.id}>
                    <span className="n">{String(i + 1).padStart(2, "0")}</span>
                    <div className="th">
                      <Photo name={s === sermons[0] ? FIRST_THUMB : sermonPhoto(s)} />
                      {/* 재생 중인 설교는 사진 위에 움직이는 막대 표시 */}
                      {on && (
                        <span className="eq" aria-hidden="true">
                          <i />
                          <i />
                          <i />
                        </span>
                      )}
                    </div>
                    <span>
                      <b>{s.title}</b>
                      <small>
                        {on ? <em>{started ? "재생 중" : "지금 보는 설교"}</em> : fmtDate(s.date)}
                        {s.scripture && <span>{s.scripture}</span>}
                      </small>
                    </span>
                  </button>
                );
              })}
            </div>
            <button className="hqmore" onClick={toArchive}>
              전체 설교 {sermons.length}편 보기 <i>↓</i>
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
