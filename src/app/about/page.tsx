import type { CSSProperties } from "react";
import { site } from "@/data/site";
import { asset } from "@/data/photos";
import { about, partners, pastor } from "@/data/church";
import VisualHero from "@/components/common/VisualHero";
import { Eyebrow, SectionHead } from "@/components/common/Heading";
import { Portrait } from "@/components/common/Photo";
import Connect from "@/components/common/Connect";
import StaffSection from "@/components/about/StaffSection";
import UnionArt from "@/components/about/UnionArt";
import IntroVideo from "@/components/about/IntroVideo";

export const metadata = { title: "교회 소개 | 주내힘교회" };

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* 교회 소개 페이지 ( /about/ ) — 스타일: src/styles/pages/about.css */
export default function AboutPage() {
  // 담임목사 약력 목록 (PC용·핸드폰용 두 곳에서 같이 씀)
  const careerList = (
    <>
      <h4>약력</h4>
      <ol>
        {pastor.career.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ol>
    </>
  );

  return (
    <>
      <VisualHero className="ahero" photo="cross_tree" label="About" line1="주님만이" line2="나의 힘이시다" desc={`${about.nameVerse} · ${site.tagline}`} />

      {/* 담임목사 — 글자 크기·줄간격·여백은 src/styles/pages/about.css 의 "담임목사 소개 글" 부분 */}
      <section className="sec" id="pastors">
        <div className="wrap">
          <div className="senior">
            {/* 왼쪽: 사진 + 약력 */}
            <div className="scol">
              <div className="zoom ptrait rv">
                {/* 담임목사 사진 — 파일은 src/data/photos.ts 의 staff_kimnamguk */}
                <Portrait name="staff_kimnamguk" alt={`${pastor.name} ${pastor.title}`} />
              </div>
              {/* 핸드폰(700px 이하)에서만: 메인 '교회 소개'처럼 아치 사진 아래에 겹쳐 놓는 이름 상자
                  (오른쪽 칸의 같은 이름 묶음은 핸드폰에서 화면에서만 숨김) — 스타일: about.css 의 .pcap */}
              <div className="pcap" aria-hidden="true">
                <span className="eyebrow">Senior pastor</span>
                <b>
                  {pastor.name}
                  <em>{pastor.title}</em>
                </b>
                <small>{pastor.nameEn}</small>
              </div>
              {/* PC: 사진 아래 약력 */}
              <div className="scareer pc rv" style={delay(0.08)}>
                {careerList}
              </div>
            </div>
            <div className="rv" style={delay(0.1)}>
              <Eyebrow>Senior pastor</Eyebrow>
              <h2>
                {pastor.name} {pastor.title}
              </h2>
              <div className="en">{pastor.nameEn}</div>
              <p className="quote">
                {pastor.quote}
              </p>
              <div className="prose">
                {pastor.intro.map((lines) => (
                  <p key={lines[0]}>
                    {lines.map((t) => (
                      <span className="ln" key={t}>
                        {t}{" "}
                      </span>
                    ))}
                  </p>
                ))}
              </div>
              {/* 핸드폰·태블릿(900px 이하): 소개 글 다음, 저서보다 먼저 나오는 약력 (PC에서는 숨김) */}
              <div className="scareer mo">{careerList}</div>
              {/* 저서 — 첫 항목(시리즈)은 넓게, 나머지는 두 줄로 */}
              <div className="sbooks">
                <h4>
                  저서 <em>{pastor.books.length}</em>
                </h4>
                <ul>
                  {pastor.books.map((t, i) => {
                    const [main, sub] = t.split("\n");
                    return (
                      <li className={sub ? "wide" : undefined} key={t}>
                        <i aria-hidden="true">{String(i + 1).padStart(2, "0")}</i>
                        <span>
                          <b>{main}</b>
                          {sub && <small>{sub}</small>}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StaffSection />
      <IntroVideo />

      {/* 연합 사역 */}
      <section className="sec" id="together">
        <div className="wrap">
          <SectionHead eyebrow="Together" title="연합 사역" />
          <div className="union">
            {partners.map((p, i) => (
              <article className="ucard rv" style={delay(i * 0.1)} key={p.name}>
                <UnionArt kind={p.key} />
                <span className="k">{p.key}</span>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <ul>
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="facts">
            {/* 세 칸 오른쪽 위 그림 — 크기·진하기 : about.css 의 .fact-ico */}
            <div className="fact rv">
              <span className="fact-ico" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M12 2.8l7.5 2.8v5.6c0 4.8-3.2 8.6-7.5 10-4.3-1.4-7.5-5.2-7.5-10V5.6z" /><path d="M12 7.6v8.2M8.9 10.6h6.2" /></svg>
              </span>
              <Eyebrow>교회명의 의미</Eyebrow>
              <h3>주님만이 나의 힘</h3>
              <span className="verse">{about.nameVerse}</span>
              <p>{about.nameMeaning}</p>
            </div>
            <div className="fact rv" style={delay(0.08)}>
              <span className="fact-ico" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M12 2.4v4.2M10.2 4.2h3.6" /><path d="M4.8 11.2L12 6.6l7.2 4.6" /><path d="M6.6 10.1v10.4h10.8V10.1" /><path d="M10.4 20.5v-3.4a1.6 1.6 0 0 1 3.2 0v3.4" /><circle cx="12" cy="12.6" r="1.4" /><path d="M3.4 20.5h17.2" /></svg>
              </span>
              <Eyebrow>소속 교단</Eyebrow>
              <h3>대한예수교장로회(합신)</h3>
              <p className="tbd">{about.denomination}</p>
            </div>
            <div className="fact rv" style={delay(0.16)}>
              {/* 교회 로고 칸은 실제 로고의 심볼 부분만 보여 줌 */}
              <span className="fact-ico logo" aria-hidden="true">
                <img src={asset("/images/logo_white.svg")} alt="" />
              </span>
              <Eyebrow>교회 로고</Eyebrow>
              <h3>CI 의미</h3>
              <p className="tbd">{about.logoMeaning}</p>
            </div>
          </div>
        </div>
      </section>

      <Connect cross still />
    </>
  );
}
