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

/* 첫 방문 순서 — 글자만 바꾸면 됩니다.
   1~3번은 예배 안내 페이지의 예배 시간 · 자주 묻는 질문 내용을 옮겨 적은 것이고,
   4번(예배 후 인사)은 임시 문구입니다. 실제 새가족 안내 절차에 맞게 고쳐 주세요. */
const STEPS: { title: string; text: string; pending?: boolean }[] = [
  { title: "예배 시간 확인", text: "주일 1부는 오전 11시, 2부 청년부예배는 오후 2시 30분에 본당에서 드립니다." },
  { title: "10분 전에 도착", text: "예배 10분 전에 오시면 안내 위원이 자리를 안내해 드립니다." },
  { title: "함께 예배", text: "아이들은 같은 시간, 부서별 장소에서 또래와 함께 예배합니다." },
  { title: "예배 후 인사", text: "예배가 끝나면 안내 위원에게 처음 오셨다고 말씀해 주세요.", pending: true },
];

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
      <VisualHero className="wchero" photo="min_hero" label="Welcome" line1="처음 오신" line2="분들께" desc="편하게 오세요. 예배부터 자리까지 차근차근 안내해 드립니다." scrollCue />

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
            <p>누구와 함께 오시든 자리가 있습니다. 눌러서 부서를 자세히 보세요.</p>
          </div>
          <div className="wc-groups">
            {groups.map((g, i) => (
              <Link className={`wc-grp g-${g.id} rv`} style={delay(i * 0.08)} href={`/ministry/#g-${g.id}`} key={g.id}>
                <small>{WHO[g.id]}</small>
                <b>{g.label}</b>
                <ul>
                  {g.items.map((m) => (
                    <li key={m.name}>
                      <span>{m.name}</span>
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
              {services.map((s) => (
                <li key={s.name}>
                  <span>{s.name}</span>
                  <b>{s.time}</b>
                  <small>{s.place}</small>
                </li>
              ))}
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
              더 궁금하시면 <b style={{ userSelect: "all" }}>{contact.phone}</b>로 연락 주세요.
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
              <span>지난 설교를 영상으로 볼 수 있습니다.</span>
              <i>→</i>
            </Link>
            <Link className="rv" style={delay(0.07)} href="/about/">
              <small>About</small>
              <b>교회와 교역자 소개</b>
              <span>주내힘교회가 어떤 교회인지 소개합니다.</span>
              <i>→</i>
            </Link>
            <Link className="rv" style={delay(0.14)} href="/story/">
              <small>Story</small>
              <b>주내힘 이야기</b>
              <span>교회 소식과 행사를 모아 두었습니다.</span>
              <i>→</i>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
