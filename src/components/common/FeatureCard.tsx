import Link from "next/link";
import { Fragment } from "react";
import type { PhotoName } from "@/data/photos";
import { Photo } from "./Photo";

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

/** "2026-11-15" → { big: "15", sub: "NOV · SUN" } */
export function eventDateParts(date: string) {
  const d = new Date(date + "T00:00:00Z");
  return { big: String(d.getUTCDate()), sub: `${MONTHS[d.getUTCMonth()]} · ${DAYS[d.getUTCDay()]}` };
}

/** "2026-09" → { big: "9", sub: "SEP · 2026" } */
export function monthDateParts(yearMonth: string) {
  const [y, m] = yearMonth.split("-");
  return { big: String(+m), sub: `${MONTHS[+m - 1]} · ${y}` };
}

/**
 * 대표 행사·게시물 카드: 큰 날짜 숫자 + 붓 자국 모양 사진 + 제목·상세
 * (메인 "교회 행사", 주내힘 이야기 상단에서 사용) — 스타일: src/styles/components/event.css
 */
export default function FeatureCard({
  href,
  date,
  photo,
  kicker,
  title,
  details,
  linkLabel,
  pending,
}: {
  href: string;
  date: { big: string; sub: string };
  photo: PhotoName;
  kicker: string;
  title: string;
  details: [label: string, value: string][];
  linkLabel: string;
  /** 확정 전 임시 내용이면 true (tbd 표시) */
  pending?: boolean;
}) {
  return (
    <Link className={pending ? "e2feat rv tbd" : "e2feat rv"} href={href}>
      <div className="e2date">
        <b>{date.big}</b>
        <span>{date.sub}</span>
      </div>
      <div className="e2img m-brush">
        <Photo name={photo} />
      </div>
      <div className="e2body">
        <small>{kicker}</small>
        <h3>{title}</h3>
        <dl>
          {details.map(([label, value]) => (
            <Fragment key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </Fragment>
          ))}
        </dl>
        <span className="tlink dark">
          {linkLabel} <i>→</i>
        </span>
      </div>
    </Link>
  );
}

/** 행사·소식 목록의 한 줄 */
export function EventRow({ href, date, title, meta }: { href: string; date: string; title: string; meta: string }) {
  return (
    <Link className="e2row" href={href}>
      <span className="d">{date}</span>
      <b>{title}</b>
      <span className="a">{meta}</span>
    </Link>
  );
}
