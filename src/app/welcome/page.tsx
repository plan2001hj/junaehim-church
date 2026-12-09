import Link from "next/link";
import type { CSSProperties } from "react";
import { contact } from "@/data/site";
import { faq, services } from "@/data/worship";
import { ministries, ministryGroups } from "@/data/ministries";
import VisualHero from "@/components/common/VisualHero";
import { Eyebrow, Mk } from "@/components/common/Heading";
import CopyButton from "@/components/common/CopyButton";

export const metadata = { title: "처음 오신 분들께 | 주내힘교회" };

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* 첫 방문 순서 카드의 작은 그림 (선 그림 · 색은 CSS 의 .wc-ill 배경과 글자색으로) */
const STEP_ART = {
  /* 시계 + 달력 */
  time: (
    <>
      <rect x="7" y="11" width="28" height="26" rx="5" />
      <path d="M7 19h28M14 7v7M28 7v7" />
      <circle cx="33" cy="33" r="9" fill="currentColor" fillOpacity=".18" />
      <path d="M33 28.5V33l3 2" />
    </>
  ),
  /* 교회 문 + 들어가는 화살표 */
  door: (
    <>
      <path d="M12 40V18L24 8l12 10v22" />
      <path d="M19 40V29a5 5 0 0 1 10 0v11" fill="currentColor" fillOpacity=".18" />
      <path d="M24 2v6M21 4.5h6" />
      <path d="M4 40h40" />
    </>
  ),
  /* 함께 모인 세 사람 */
  people: (
    <>
      <circle cx="24" cy="14" r="5.5" fill="currentColor" fillOpacity=".18" />
      <path d="M14 38v-4a10 10 0 0 1 20 0v4" />
      <circle cx="10" cy="19" r="4" />
      <path d="M3 36v-2a7 7 0 0 1 9-6.7" />
      <circle cx="38" cy="19" r="4" />
      <path d="M45 36v-2a7 7 0 0 0-9-6.7" />
    </>
  ),
  /* 말풍선 속 하트 — 인사 */
  heart: (
    <>
      <path d="M8 10h32a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H22l-8 7v-7H8a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z" />
      <path d="M24 29s-7-4.3-7-9a3.8 3.8 0 0 1 7-2 3.8 3.8 0 0 1 7 2c0 4.7-7 9-7 9z" fill="currentColor" fillOpacity=".18" />
    </>
  ),
};

/* 첫 방문 순서 — 글자만 바꾸면 됩니다.
   1~3번은 예배 안내 페이지의 예배 시간 · 자주 묻는 질문 내용을 옮겨 적은 것이고,
   4번(예배 후 인사)은 임시 문구입니다. 실제 새가족 안내 절차에 맞게 고쳐 주세요. */
const STEPS: { title: string; text: string; ill: keyof typeof STEP_ART; pending?: boolean }[] = [
  { title: "예배 시간 확인", text: "주일 1부 오전 11시 · 2부 오후 2시 30분", ill: "time" },
  { title: "10분 전에 도착", text: "안내 위원이 자리를 안내해 드려요.", ill: "door" },
  { title: "함께 예배", text: "아이들은 같은 시간, 부서별로 예배해요.", ill: "people" },
  { title: "예배 후 인사", text: "안내 위원에게 처음 왔다고 말씀해 주세요.", ill: "heart", pending: true },
];

/* 나이에 맞는 부서 카드 머리의 작은 그림 */
const GROUP_ART = {
  /* 새싹 — 아이 · 청소년 */
  edu: (
    <>
      <path d="M24 42V24" />
      <path d="M24 26c0-8-6-12-14-12 0 8 6 12 14 12z" fill="currentColor" fillOpacity=".18" />
      <path d="M24 22c0-7 5-11 13-11 0 7-5 11-13 11z" fill="currentColor" fillOpacity=".18" />
      <path d="M14 42h20" />
    </>
  ),
  /* 함께 걷는 두 사람 — 청년 */
  youth: (
    <>
      <circle cx="17" cy="12" r="5" fill="currentColor" fillOpacity=".18" />
      <circle cx="32" cy="12" r="5" fill="currentColor" fillOpacity=".18" />
      <path d="M8 40v-8a9 9 0 0 1 18 0v8" />
      <path d="M23 26.5A9 9 0 0 1 41 32v8" />
    </>
  ),
  /* 집 안의 하트 — 장년 · 가정 */
  adult: (
    <>
      <path d="M6 22L24 7l18 15" />
      <path d="M10 19v21h28V19" />
      <path d="M24 35s-6-3.6-6-7.6a3.3 3.3 0 0 1 6-1.8 3.3 3.3 0 0 1 6 1.8c0 4-6 7.6-6 7.6z" fill="currentColor" fillOpacity=".18" />
    </>
  ),
};

/* 나이에 맞는 부서 카드에 쓰는 한 줄 소개 */
const WHO: Record<string, string> = { edu: "아이 · 청소년과 함께라면", youth: "청년이라면", adult: "장년 · 가정이라면" };

/* 처음 오신 분들께 ( /welcome/ ) — 스타일: src/styles/pages/welcome.css
   헤더 · 메인 배너 · 푸터 위 배너 · 푸터의 "처음 오셨나요?" 가 모두 이 페이지로 옵니다. */
export default function WelcomePage() {
  const groups = ministryGroups
    .filter((g) => g.id !== "assoc")
    .map((g) => {
      const items = ministries.filter((m) => m.group === g.id);
      return { ...g, items };
    });

  return (
    <>
      <VisualHero className="wchero" photo="min_hero" label="Welcome" line1="처음 오신" line2="분들께" desc="편하게 오세요. 차근차근 안내해 드릴게요." scrollCue />

      {/* 첫 방문 순서 */}
      <section className="sec" id="first">
        <div className="wrap">
          <div className="sec-head rv">
            <div>
              <Eyebrow>Your first visit</Eyebrow>
              <h2>
                <Mk>첫 방문, 이렇게 오시면 됩니다</Mk>
              </h2>
            </div>
          </div>
          <ol className="wc-steps">
            {STEPS.map((s, i) => (
              <li className={`rv${s.pending ? " tbd" : ""}`} style={delay(i * 0.07)} key={s.title}>
                <span className={`wc-ill i-${s.ill}`} aria-hidden="true">
                  <svg viewBox="0 0 48 48">{STEP_ART[s.ill]}</svg>
                </span>
                <span className="wc-no">{String(i + 1).padStart(2, "0")}</span>
                <b>{s.title}</b>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 나이에 맞는 부서 */}
      <section className="paper wc-who" id="who">
        <div className="wrap">
          <div className="wc-head rv">
            <span className="kicker">Find your place</span>
            <h2>
              나이에 맞는 <em>예배와 부서</em>
            </h2>
            <p>누구와 오셔도 함께할 자리가 있어요.</p>
          </div>
          <div className="wc-groups">
            {groups.map((g, i) => (
              <Link className={`wc-grp g-${g.id} rv`} style={delay(i * 0.08)} href={`/ministry/#g-${g.id}`} key={g.id}>
                {/* 카드 머리: 색 타일 그림 + 누구라면 + 부서 이름 */}
                <div className="wg-top">
                  <span className="wg-ill" aria-hidden="true">
                    <svg viewBox="0 0 48 48">{GROUP_ART[g.id as keyof typeof GROUP_ART]}</svg>
                  </span>
                  <div>
                    <small>{WHO[g.id]}</small>
                    <b>{g.label}</b>
                  </div>
                </div>
                <ul>
                  {g.items.map((m) => (
                    <li key={m.name}>
                      <span>
                        {m.name}
                        {m.age && m.sub !== g.label && <small>{m.sub}</small>}
                      </span>
                      <em>{m.age || m.sub}</em>
                    </li>
                  ))}
                </ul>
                <span className="wc-go">
                  부서 소개 보기 <i>→</i>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 예배 시간 · 오시는 길 */}
      <section className="sec wc-info" id="info">
        <div className="wrap wc-infogrid">
          <div className="rv">
            <Eyebrow>Service times</Eyebrow>
            <h2>
              <Mk>예배 시간</Mk>
            </h2>
            <ul className="wc-times">
              {services.map((s, i) => {
                /* "오전 11:00" → 작은 "오전" + 큰 "11:00" */
                const [ampm, clock] = s.time.includes(" ") ? s.time.split(" ") : ["", s.time];
                return (
                  <li className={i === 0 ? "main" : undefined} key={s.name}>
                    <div className="wt-when">
                      {ampm && <small>{ampm}</small>}
                      <b>{clock}</b>
                    </div>
                    <div className="wt-what">
                      <span>{s.name}</span>
                      <small>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
                          <circle cx="12" cy="9.5" r="2.5" />
                        </svg>
                        {s.place}
                      </small>
                    </div>
                  </li>
                );
              })}
            </ul>
            <Link className="tlink" href="/worship/#gather">
              예배 안내 전체 보기 <i>→</i>
            </Link>
          </div>
          <div className="wc-loc rv" style={delay(0.1)}>
            <Eyebrow>Find us</Eyebrow>
            <h2>
              <Mk>오시는 길</Mk>
            </h2>
            <p className="wc-addr">
              {contact.address}
              <small>우편번호 {contact.zip}</small>
            </p>
            <p className="wc-tel">
              전화 문의 <a href={`tel:${contact.phone}`}>{contact.phone}</a>
            </p>
            <div className="acts">
              <a className="btn primary" href={contact.mapUrl} target="_blank" rel="noopener">
                지도에서 보기 <i>→</i>
              </a>
              <CopyButton className="btn ghost" text={contact.address} label="주소 복사" />
            </div>
            <Link className="tlink" href="/worship/#location">
              오시는 길 자세히 <i>→</i>
            </Link>
          </div>
        </div>
      </section>

      {/* 자주 묻는 질문 — 예배 안내 페이지와 같은 내용 (src/data/worship.ts 의 faq) */}
      <section className="paper faqsec" id="faq">
        <div className="wrap fqgrid">
          <div className="fqhead rv">
            <span className="kicker">Questions</span>
            <h2>
              자주 묻는
              <br />
              <em>질문</em>
            </h2>
            <p>
              더 궁금하면 <b style={{ userSelect: "all" }}>{contact.phone}</b>
            </p>
          </div>
          <div className="faq fq2">
            {faq.map((f, i) => (
              <details className="rv" style={delay(i * 0.06)} open={i === 1} key={f.q}>
                <summary>
                  <span className="fqn">{String(i + 1).padStart(2, "0")}</span>
                  <span className="fqq">{f.q}</span>
                  <i className="fqx" aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 더 알아보기 */}
      <section className="sec wc-more" id="more">
        <div className="wrap">
          <div className="sec-head rv">
            <div>
              <Eyebrow>Before you come</Eyebrow>
              <h2>
                <Mk>오시기 전에 미리 만나 보세요</Mk>
              </h2>
            </div>
          </div>
          <div className="wc-links">
            <Link className="rv" href="/sermon/">
              <small>Sermon</small>
              <b>주일 설교 듣기</b>
              <span>설교 영상 다시 보기</span>
              <i>→</i>
            </Link>
            <Link className="rv" style={delay(0.07)} href="/about/">
              <small>About</small>
              <b>교회와 교역자 소개</b>
              <span>어떤 교회인지 알아보기</span>
              <i>→</i>
            </Link>
            <Link className="rv" style={delay(0.14)} href="/story/">
              <small>Story</small>
              <b>주내힘 이야기</b>
              <span>소식과 행사 모아 보기</span>
              <i>→</i>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
