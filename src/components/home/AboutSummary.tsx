import Link from "next/link";
import type { CSSProperties } from "react";
import { values } from "@/data/church";
import { Photo } from "@/components/common/Photo";

/* 메인 · 교회 소개 요약 (밝은 종이 배경) — 스타일: src/styles/pages/home/about.css */
export default function AboutSummary() {
  return (
    <section className="paper about2">
      <div className="wrap">
        {/* 오른쪽 위에서 퍼지는 빛줄기 장식 */}
        <svg className="rays" viewBox="0 0 600 600" aria-hidden="true">
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d={`M600 0L${-40 + i * 70} 600`} />
          ))}
        </svg>

        <div className="a2grid">
          <figure className="a2fig rv">
            <div className="a2img m-arch">
              <Photo name="cross_tree" />
            </div>
            <blockquote>
              주님만이
              <br />
              <em>나의 힘</em>이시다<cite>이사야 12:2</cite>
            </blockquote>
          </figure>

          <div className="a2txt rv" style={{ "--d": ".1s" } as CSSProperties}>
            <span className="kicker">About</span>
            <h2>
              예배와 말씀으로
              <br />
              연합을 꿈꾸는 교회
            </h2>
            <ul className="vals">
              {values.map((v) => (
                <li key={v.name}>
                  <span className="vk">{v.name}</span>
                  <span className="vb">{v.short}</span>
                </li>
              ))}
            </ul>
            <Link className="tlink dark" href="/about/">
              교회 소개 <i>→</i>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
