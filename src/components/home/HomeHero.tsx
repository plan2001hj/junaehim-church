"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { asset, photos, type PhotoName } from "@/data/photos";
import { site } from "@/data/site";

/* 메인 배너 — 사진 5장이 6초씩 번갈아 나옵니다. 스타일: src/styles/pages/home/hero.css */

/** 배너 사진 순서. 세로 화면(휴대폰)에서는 mobile 사진이 있으면 그것을 씁니다. */
const SLIDES: { desktop: PhotoName; mobile?: PhotoName; video?: string }[] = [
  /* 1번째: 영상 ma_ba01.mp4 (6초) — 영상이 준비되기 전과 '움직임 줄이기' 설정에서는 photo_ma-ba-05 사진이 대신 보임 */
  { desktop: "mb5", video: asset("/images/site/ma_ba01.mp4") },
  { desktop: "p002" },
  { desktop: "mb2" },
  /* 4번째: photo_min_hero (PC · 휴대폰 모두) */
  { desktop: "min_hero" },
  { desktop: "hb4", mobile: "hb4_m" },
];

/** "쉼과 여유, 따뜻함과 꿈이 있는 교회" → 세 줄로 나누기 */
function titleLines(tagline: string) {
  const i = tagline.indexOf(", ");
  const first = i > 0 ? tagline.slice(0, i + 1) : tagline;
  const rest = i > 0 ? tagline.slice(i + 2).split(" ") : [];
  const half = Math.ceil(rest.length / 2);
  return [first, rest.slice(0, half).join(" "), rest.slice(half).join(" ")];
}

export default function HomeHero() {
  const [portrait, setPortrait] = useState(false);
  const [line1, line2, line3] = titleLines(site.tagline);
  const video = useRef<HTMLVideoElement>(null);

  /* 1번 영상 — 배너가 한 바퀴(30초) 돌아 다시 나올 때마다 처음부터 재생 (slideFade 애니메이션이 새로 시작될 때) */
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const restart = () => {
      v.currentTime = 0;
      v.play().catch(() => {});
    };
    v.addEventListener("animationiteration", restart);
    return () => v.removeEventListener("animationiteration", restart);
  }, []);

  useEffect(() => {
    const mq = matchMedia("(max-width:1099px) and (orientation:portrait)");
    const update = () => setPortrait(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section className="hero2 fs">
      <div className="bg" data-plx=".25" aria-hidden="true">
        <div className="slides s5">
          {SLIDES.map((s, i) =>
            s.video ? (
              <video
                key={s.desktop}
                ref={video}
                className="slide-video"
                src={s.video}
                poster={photos[s.desktop]}
                muted
                autoPlay
                playsInline
                preload="auto"
                style={{ "--i": i } as CSSProperties}
              />
            ) : (
              <img key={s.desktop} src={photos[(portrait && s.mobile) || s.desktop]} alt="" style={{ "--i": i } as CSSProperties} />
            ),
          )}
        </div>
      </div>
      <div className="shade" aria-hidden="true" />
      {/* photo_ma-ba-01(4번째) 사진이 보일 때만 위·아래를 더 어둡게 덮는 막 — hero.css 의 .shade-s2 */}
      <div className="shade-s2" aria-hidden="true" />

      <div className="wrap hero2-in" data-fade="">
        <div className="hero2-txt">
          <h1>
            <small>주내힘교회는,</small>
            <span className="ln">
              <span>{line1}</span>
            </span>
            {line2 && (
              <span className="ln">
                <span>
                  <em>{line2}</em>
                </span>
              </span>
            )}
            {line3 && (
              <span className="ln">
                <span>{line3}</span>
              </span>
            )}
          </h1>
          <div className="acts">
            <Link className="btn primary" href="/welcome/">
              처음 오셨나요? <i>→</i>
            </Link>
            <Link className="btn ghost" href="/sermon/">
              주일 설교
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
