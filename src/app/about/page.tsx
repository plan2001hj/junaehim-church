import type { CSSProperties } from "react";
import { site } from "@/data/site";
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
              <div className="zoom rv" style={{ borderRadius: "var(--r)" }}>
                {/* 담임목사 사진 — 파일은 src/data/photos.ts 의 staff_kimnamguk */}
                <Portrait name="staff_kimnamguk" alt={`${pastor.name} ${pastor.title}`} />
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
            <div className="fact rv">
              <Eyebrow>교회명의 의미</Eyebrow>
              <h3>주님만이 나의 힘</h3>
              <span className="verse">{about.nameVerse}</span>
              <p>{about.nameMeaning}</p>
            </div>
            <div className="fact rv" style={delay(0.08)}>
              <Eyebrow>소속 교단</Eyebrow>
              <h3>대한예수교장로회(합신)</h3>
              <p className="tbd">{about.denomination}</p>
            </div>
            <div className="fact rv" style={delay(0.16)}>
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
