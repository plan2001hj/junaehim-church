import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { contact } from "@/data/site";
import { deptServices, faq, services } from "@/data/worship";
import OfferingArt from "@/components/worship/OfferingArt";
import WorshipArt from "@/components/worship/WorshipArt";
import VisualHero from "@/components/common/VisualHero";
import { Eyebrow, Mk } from "@/components/common/Heading";
import { VillageArt } from "@/components/common/LineArt";
import CopyButton from "@/components/common/CopyButton";
import LocationMapArt from "@/components/common/LocationMapArt";

export const metadata = { title: "예배 안내 | 주내힘교회" };

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* 오시는 길 목록 아이콘 */
const ICONS: Record<string, ReactNode> = {
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  mail: <path d="M3 6h18v12H3zM3 7l9 6 9-6" />,
  bus: (
    <>
      <path d="M6 4h12a2 2 0 0 1 2 2v10H4V6a2 2 0 0 1 2-2zM4 11h16M7 19v-3M17 19v-3" />
      <circle cx="8" cy="14" r=".6" />
      <circle cx="16" cy="14" r=".6" />
    </>
  ),
  car: <path d="M5 16V11l2-5h10l2 5v5zM5 16v3M19 16v3M5 11h14" />,
};

/** href 를 주면 눌러서 바로 연결 (전화 = tel:, 이메일 = mailto:) */
function LocationItem({ icon, label, value, selectable, pending, href }: { icon: string; label: string; value: string; selectable?: boolean; pending?: boolean; href?: string }) {
  const body = (
    <>
      <i>
        <svg viewBox="0 0 24 24">{ICONS[icon]}</svg>
      </i>
      <span>
        <small>{label}</small>
        <b style={selectable ? { userSelect: "all" } : undefined}>{value}</b>
      </span>
    </>
  );
  return (
    <li className={pending ? "tbd" : href ? "lnk" : undefined}>
      {href ? (
        <a href={href} aria-label={`${label} ${value}`}>
          {body}
        </a>
      ) : (
        body
      )}
    </li>
  );
}

/* 예배 안내 페이지 ( /worship/ ) — 스타일: src/styles/pages/worship.css */
export default function WorshipPage() {
  return (
    <>
      <VisualHero className="whero" photo="p002" label="Worship" line1="함께 드리는" line2="예배" desc="처음 오셔도 편하게 함께해요." scrollCue />

      {/* 예배 시간 */}
      <section className="sec" id="gather">
        <div className="wrap">
          <div className="sec-head rv">
            <div>
              <Eyebrow>Gather with us</Eyebrow>
              <h2>
                <Mk>예배 시간</Mk>
              </h2>
            </div>
            <p style={{ margin: 0 }}>{contact.address}</p>
          </div>

          <div className="svcards">
            {services.map((s, i) => (
              <div className={`svc sva sv${i + 1} rv`} style={delay(i * 0.08)} key={s.name}>
                {/* 사진 대신 색 바탕 + 흰 선 그림 — 그림: WorshipArt.tsx / 색: worship.css 의 .svc.sv1 ~ .sv4 */}
                <div className="svart" aria-hidden="true">
                  <WorshipArt index={i} />
                </div>
                <span className="svday">{s.day}</span>
                <div className="svin">
                  <small>{s.name}</small>
                  <b>{s.time}</b>
                  <span>{s.place}</span>
                </div>
              </div>
            ))}
          </div>

          {/* 다음 세대 예배 */}
          <div className="dpwrap rv">
            <div className="dphead">
              <Eyebrow>Next generation</Eyebrow>
              <h3>다음 세대 예배</h3>
              <p>같은 시간, 부서별 장소에서 예배합니다.</p>
              <Link className="btn ghost sm" href="/ministry/">
                부서 소개 <i>→</i>
              </Link>
            </div>
            {/* 세 부서를 하나로 묶는 이름표 줄 — 왼쪽 제목에서 뻗어 나와 세 카드를 감쌉니다 */}
            <p className="dplab" aria-hidden="true">
              <b>{deptServices.length}개 부서</b>
              <span>유치부 · 초등부 · 청소년부</span>
              <i />
            </p>
            {/* 사진 대신 색 카드 + 흰 선 그림: 유치부=새싹(1) · 초등부=꽃(2) · 청소년부=나무(4) */}
            {deptServices.map((d, i) => (
              <Link className={`dpc dpa dp${i + 1}`} href="/ministry/" key={d.name}>
                <div className="dpart" aria-hidden="true">
                  <VillageArt index={[1, 2, 4][i] ?? 1} />
                </div>
                <span>
                  <b>{d.name}</b>
                  <small>{d.time}</small>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 자주 묻는 질문 */}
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
            <Link className="tlink dark" href="/worship/#location">
              오시는 길 <i>→</i>
            </Link>
          </div>
          <div className="faq fq2">
            {faq.map((f, i) => (
              <details className="rv" style={delay(i * 0.06)} open={i === 0} key={f.q}>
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

      {/* 오시는 길 */}
      <section className="locband" id="location">
        <div className="locmap" aria-hidden="true">
          <LocationMapArt />
        </div>
        <div className="wrap locin">
          <div className="loccard rv">
            <Eyebrow>Find us</Eyebrow>
            <h2>
              <Mk>오시는 길</Mk>
            </h2>
            <p className="addr">
              {/* 괄호 안(약수동 844)은 줄이 갈리지 않게 */}
              {contact.address.replace(/\([^)]*\)/, (m) => m.replace(/ /g, "\u00a0"))}
              <small>우편번호 {contact.zip}</small>
            </p>
            <ul className="locl">
              <LocationItem icon="phone" label="전화" value={contact.phone} href={`tel:${contact.phone.replaceAll("-", "")}`} />
              <LocationItem icon="mail" label="이메일" value={contact.email} href={`mailto:${contact.email}`} />
              <LocationItem icon="bus" label="대중교통" value="약수역 인근 · 안내 문구 필요" pending />
              <LocationItem icon="car" label="주차" value="주차 가능 여부·위치 필요" pending />
            </ul>
            <div className="acts">
              <a className="btn primary" href={contact.mapUrl} target="_blank" rel="noopener">
                지도에서 보기 <i>→</i>
              </a>
              <CopyButton className="btn ghost" text={contact.address} label="주소 복사" />
            </div>
          </div>
        </div>
      </section>

      {/* 온라인 헌금 */}
      <section className="offband fs" id="offering" data-comp="OfferingAccount">
        {/* 배경 : 어두운 바탕 + 빛나는 십자가 + 이웃을 돕는 선 그림 */}
        <OfferingArt />
        <div className="wrap offin">
          <div className="rv">
            <Eyebrow>Offering</Eyebrow>
            <h2>
              <Mk>온라인 헌금</Mk>
            </h2>
            <p>감사의 마음을 담아 드리는 예배입니다.</p>
          </div>
          <div className="offcard rv" style={delay(0.1)}>
            <small>{contact.offering.bank}</small>
            <b>{contact.offering.account}</b>
            <span>예금주 {contact.offering.holder}</span>
            <CopyButton className="btn primary" text={contact.offering.account} label="계좌번호 복사" />
          </div>
        </div>
      </section>
    </>
  );
}
