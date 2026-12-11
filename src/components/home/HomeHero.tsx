"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { photos, type PhotoName } from "@/data/photos";
import { site } from "@/data/site";

/* 메인 배너 — 사진 5장이 6초씩 번갈아 나옵니다. 스타일: src/styles/pages/home/hero.css */

/** 배너 사진 순서. 세로 화면(휴대폰)에서는 mobile 사진이 있으면 그것을 씁니다. */
const SLIDES: { desktop: PhotoName; mobile?: PhotoName }[] = [
  { desktop: "mb5" },
  { desktop: "p002" },
  { desktop: "mb2" },
  /* PC · 가로 화면은 photo_min_hero, 휴대폰(세로)은 예전 사진 photo_ma-ba-01 그대로 */
  { desktop: "min_hero", mobile: "mb1" },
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
          {SLIDES.map((s, i) => (
            <img key={s.desktop} src={photos[(portrait && s.mobile) || s.desktop]} alt="" style={{ "--i": i } as CSSProperties} />
          ))}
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
