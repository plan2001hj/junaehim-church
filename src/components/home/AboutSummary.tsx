import Link from "next/link";
import type { CSSProperties } from "react";
import { values } from "@/data/church";
import { Photo } from "@/components/common/Photo";

/** 가치 카드 아이콘 (순서대로 쉼 · 여유 · 따뜻함 · 꿈) — 24칸 격자 선 그림 */
const VALUE_ICONS = [
  // 쉼 — 잎사귀
  <path key="0" d="M5 19c0-8.2 5.8-13.4 14-14-.6 8.2-5.8 14-14 14zM5 19l7.5-7.5" />,
  // 여유 — 활짝 열린 문
  <path key="1" d="M3.5 20.5h17M6 20.5V4h8v16.5M14 4l4.5 2.2v14.3M11.2 12.4h.01" />,
  // 따뜻함 — 하트
  <path key="2" d="M12 19.5s-7.2-4.4-7.2-9.6A4 4 0 0 1 12 7.6a4 4 0 0 1 7.2 2.3c0 5.2-7.2 9.6-7.2 9.6z" />,
  // 꿈 — 반짝이는 별
  <path key="3" d="M12 3.5l2.1 5.4 5.4 2.1-5.4 2.1-2.1 5.4-2.1-5.4-5.4-2.1 5.4-2.1zM19 3.8v2.6M17.7 5.1h2.6" />,
];

/* 메인 · 교회 소개 요약 (밝은 종이 배경) — 스타일: src/styles/pages/home/about.css */
export default function AboutSummary() {
  return (
    <section className="paper about2">
      <div className="wrap">
        {/* (오른쪽 위에서 퍼지던 빛줄기 선 장식은 뺐습니다) */}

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
            {/* 네 가지 가치 — 2×2 카드 (번호 · 아이콘 · 키워드 · 영문 · 한 문장) / 스타일: home/about.css 의 "가치 카드" */}
            <ul className="vals vcards">
              {values.map((v, i) => (
                <li key={v.name}>
                  <span className="vhead">
                    <i className="vico" aria-hidden="true">
                      <svg viewBox="0 0 24 24">{VALUE_ICONS[i]}</svg>
                    </i>
                    <span className="vno">{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  <span className="vk">
                    {v.name}
                    <small>{v.en}</small>
                  </span>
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
