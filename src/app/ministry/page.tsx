import type { CSSProperties } from "react";
import { ministriesOf, ministryGroups, type Ministry } from "@/data/ministries";
import { Eyebrow } from "@/components/common/Heading";
import { PhotoBox } from "@/components/common/Photo";
import Connect from "@/components/common/Connect";
import { VillageArt } from "@/components/common/LineArt";
import GenArt from "@/components/ministry/GenArt";
import JourneyNav from "@/components/ministry/JourneyNav";

export const metadata = { title: "부서 소개 | 주내힘교회" };

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/** 그룹 머리말: 번호 + 이름 + 한 줄 소개 */
function GroupHead({ index }: { index: number }) {
  const g = ministryGroups[index];
  return (
    <div className="ghead rv">
      <span className="gnum">{String(index + 1).padStart(2, "0")}</span>
      <div>
        <h2>{g.label}</h2>
        <p>{g.intro}</p>
      </div>
    </div>
  );
}

const AgeBadge = ({ m }: { m: Ministry }) => (m.age && m.group !== "assoc" ? <span className="badge">{m.age}</span> : null);
const StaffBadge = ({ m }: { m: Ministry }) => (m.staff.length ? <span className="badge">담당 {m.staff.join(", ")}</span> : null);
const Points = ({ m }: { m: Ministry }) => (
  <ul>
    {m.points.map((p) => (
      <li key={p}>{p}</li>
    ))}
  </ul>
);

/** 자치회 카드의 흰 선 그림 — 0 남성 자치회(어깨를 맞댄 세 사람) · 1 여성 자치회(올림머리·단발머리의 세 여성) */
function AssocArt({ index }: { index: number }) {
  const art = [
    <>
      <path d="M10 88h100" />
      <circle cx="60" cy="40" r="10" />
      <path d="M38 88c0-15 9-24 22-24s22 9 22 24" />
      <circle cx="29" cy="49" r="8" />
      <path d="M12 88c0-12 7-19 17-19c4 0 7 1 10 3" />
      <circle cx="91" cy="49" r="8" />
      <path d="M108 88c0-12-7-19-17-19c-4 0-7 1-10 3" />
    </>,
    <>
      <path d="M10 88h100" />
      {/* 가운데: 올림머리(쪽) + 앞머리 + 어깨까지 내려오는 머리 */}
      <circle cx="60" cy="25" r="4.5" />
      <path d="M60 29.5c-8 0-13 6.5-13 15c0 6-1.5 10-4.5 13.5c4 1 8 0 10.5-2.5" />
      <path d="M60 29.5c8 0 13 6.5 13 15c0 6 1.5 10 4.5 13.5c-4 1-8 0-10.5-2.5" />
      <path d="M52 40c4-1.5 8.5-4.5 10.5-8.5c1.5 4 4 7 7.5 8.5" />
      <path d="M53 49c1.5 4.5 4 7 7 7s5.5-2.5 7-7" />
      <path d="M42 88c0-12 7-19.5 18-19.5s18 7.5 18 19.5" />
      <path d="M55 69c1.4 2.4 3 3.6 5 3.6s3.6-1.2 5-3.6" />
      {/* 왼쪽 · 오른쪽: 어깨까지 오는 단발머리 */}
      <path d="M29 40.5c-6.5 0-10.5 5-10.5 11.5c0 5-1 8.5-3.5 11.5c3 0.8 6 0 8-2" />
      <path d="M29 40.5c6.5 0 10.5 5 10.5 11.5c0 5 1 8.5 3.5 11.5c-3 0.8-6 0-8-2" />
      <path d="M22.5 51c3.5-0.5 7-3 8.5-6.5c1.2 3 3 5.2 5.5 6.5" />
      <path d="M23.5 57c1.2 3.5 3.2 5.5 5.5 5.5s4.3-2 5.5-5.5" />
      <path d="M14 88c0-10 5.5-17 15-17c2.8 0 5.2 0.6 7.2 1.8" />
      <path d="M91 40.5c6.5 0 10.5 5 10.5 11.5c0 5 1 8.5 3.5 11.5c-3 0.8-6 0-8-2" />
      <path d="M91 40.5c-6.5 0-10.5 5-10.5 11.5c0 5-1 8.5-3.5 11.5c3 0.8 6 0 8-2" />
      <path d="M97.5 51c-3.5-0.5-7-3-8.5-6.5c-1.2 3-3 5.2-5.5 6.5" />
      <path d="M96.5 57c-1.2 3.5-3.2 5.5-5.5 5.5s-4.3-2-5.5-5.5" />
      <path d="M106 88c0-10-5.5-17-15-17c-2.8 0-5.2 0.6-7.2 1.8" />
    </>,
  ][index];
  return (
    <svg viewBox="0 0 120 108" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {art}
    </svg>
  );
}

/* 부서 소개 페이지 ( /ministry/ ) — 스타일: src/styles/pages/ministry.css */
export default function MinistryPage() {
  const edu = ministriesOf("edu");
  const villages = edu.slice(0, 4);
  const teen = edu[4];
  const youth = ministriesOf("youth");
  const adult = ministriesOf("adult")[0];
  const assoc = ministriesOf("assoc");

  return (
    <>
      {/* 맨 위: 제목 + 세대를 잇는 그림(사진 + 선 그림) */}
      <section className="mhero fs">
        <div className="wrap" data-fade="">
          <div className="mhero-in">
            <div className="mhero-txt">
              <Eyebrow>Ministry</Eyebrow>
              <h1>
                세대를 잇는
                <br />
                <em>공동체</em>
              </h1>
              <p>유아부부터 장년부까지, 함께 자라갑니다.</p>
            </div>
            <GenArt />
          </div>
        </div>
      </section>

      <JourneyNav />

      {/* 01 교육부 */}
      <section className="gsec" id="g-edu">
        <div className="wrap">
          <GroupHead index={0} />
          <div className="grow">
            {villages.map((m, i) => (
              <article className={`gcard vcard v${i + 1} rv`} style={delay(i * 0.1)} id={`m-${m.name}`} key={m.name}>
                <div className="vart" aria-hidden="true">
                  <VillageArt index={i} />
                </div>
                <div className="body">
                  <div className="vtop">
                    <small className="sub">{m.sub}</small>
                    <span className="vage">{m.age}</span>
                  </div>
                  <h3>{m.name}</h3>
                  <Points m={m} />
                  <p className="vstaff">
                    <span>담당</span>
                    <b>{m.staff.join(", ")}</b>
                  </p>
                </div>
              </article>
            ))}
          </div>
          {teen && (
            <article className="feature dark vfeat rv" id={`m-${teen.name}`}>
              <div className="vart" aria-hidden="true">
                <VillageArt index={4} />
              </div>
              <div className="body">
                <small className="sub">{teen.sub}</small>
                <h3>{teen.name}</h3>
                <div className="badges">
                  <AgeBadge m={teen} />
                  <StaffBadge m={teen} />
                </div>
                <Points m={teen} />
              </div>
            </article>
          )}
        </div>
      </section>

      {/* 02 청년부 */}
      <section className="gsec band fs" id="g-youth">
        {/* 배경: 사진 대신 짙은 바탕 + 작은 점 + 민트 빛 + 가는 선(세 공동체를 잇는 세 개의 원) — ministry.css 의 .ybg */}
        <div className="ybg" aria-hidden="true">
          <svg viewBox="0 0 600 400" fill="none" stroke="currentColor" strokeWidth="1">
            <circle cx="230" cy="200" r="120" />
            <circle cx="370" cy="200" r="120" />
            <circle cx="300" cy="320" r="120" />
          </svg>
        </div>
        <div className="wrap">
          <GroupHead index={1} />
          <div className="ygrid">
            {youth.map((m, i) => (
              <article className="ycard rv" style={delay(i * 0.1)} id={`m-${m.name}`} key={m.name}>
                <div className="bgp">
                  <PhotoBox name={m.photo} />
                </div>
                <div className="yin">
                  <span className="tag">{m.age}</span>
                  <h3>{m.name}</h3>
                  {m.motto && <p className="motto">{m.motto}</p>}
                  <p>{m.points.join(" ")}</p>
                  <small>담당 {m.staff.join(", ")}</small>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03 장년부 */}
      <section className="gsec" id="g-adult">
        <div className="wrap">
          <GroupHead index={2} />
          {adult && (
            <article className="feature light rv" id={`m-${adult.name}`}>
              <div className="zoom">
                <PhotoBox name={adult.photo} />
              </div>
              <div className="body">
                <small className="sub">{adult.sub}</small>
                <h3>{adult.name}</h3>
                <p className="motto">하나님이 주인 되시는 가정</p>
                <Points m={adult} />
                <div className="parish">
                  {adult.staff.map((s) => {
                    const [parish, ...name] = s.split(" ");
                    return (
                      <div key={s}>
                        <small>{parish}</small>
                        <b>{name.join(" ")}</b>
                      </div>
                    );
                  })}
                </div>
              </div>
            </article>
          )}
        </div>
      </section>

      {/* 04 자치회 */}
      <section className="gsec soft" id="g-assoc">
        <div className="wrap">
          <GroupHead index={3} />
          <div className="union">
            {assoc.map((m, i) => (
              <article className={`acard ac${i + 1} rv`} style={delay(i * 0.1)} id={`m-${m.name}`} key={m.name}>
                <div className="vart" aria-hidden="true">
                  <AssocArt index={i} />
                </div>
                <div className="body">
                  <h3>{m.name}</h3>
                  <div className="badges">
                    {(m.age || "").split(" · ").map((t) => (
                      <span className="badge" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                  <Points m={m} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Connect still />
    </>
  );
}
