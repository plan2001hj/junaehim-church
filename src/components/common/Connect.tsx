import Link from "next/link";
import type { CSSProperties } from "react";
import { Eyebrow } from "./Heading";
import { Photo } from "./Photo";
import type { PhotoName } from "@/data/photos";

/** 페이지 맨 아래 연결 배너 (교회 소개 · 부서 소개 · 주내힘 이야기)
 *  photo 를 주면 그 페이지에서만 배경 사진이 바뀝니다. (기본: hb1)
 *  cross 를 주면 오른쪽에 메인 화면과 같은 빛 십자가가 나타납니다. (스타일: connect.css 의 .ccross)
 *  low 를 주면 사진을 줄여서 오른쪽 아래에 놓습니다. 글자와 겹치지 않아 사진 내용이 잘 보입니다. (스타일: connect.css 의 .bglow)
 *  still 을 주면 배경 사진이 고정되지 않고 배너와 함께 스크롤됩니다. (스타일: connect.css 의 .nofix) */
export default function Connect({ photo = "hb1", cross = false, low = false, still = false }: { photo?: PhotoName; cross?: boolean; low?: boolean; still?: boolean }) {
  return (
    <section className={`connect fs${low ? " bglow" : ""}${still ? " nofix" : ""}`}>
      {/* 배경 사진 — 스크롤해도 화면에 고정되어 보입니다 (스타일: connect.css 의 .fixedbg) */}
      <div className="plx fixedbg" aria-hidden="true">
        <Photo name={photo} />
      </div>
      <div className="tint" aria-hidden="true" />
      {cross && <i className="ccross" aria-hidden="true" />}
      <div className="wrap">
        <div className="rv">
          <Eyebrow>Welcome home</Eyebrow>
          {/* 문구: 첫 줄(cs-lead)은 작게, <b> 로 감싼 말은 굵게 강조됩니다. 줄바꿈은 <br /> 위치로 조절 */}
          <h2 className="cslogan">
            <span className="cs-lead">주내힘교회는</span>
            <b>예배와 말씀</b>을 통해
            <br />
            <b>연합의 비전</b>을
            <br />
            꿈꾸는 교회입니다.
          </h2>
        </div>
        <div className="acts rv" style={{ "--d": ".1s" } as CSSProperties}>
          <Link className="btn" href="/welcome/">
            처음 오셨나요? <i>→</i>
          </Link>
          <Link className="btn ghost" href="/worship/">
            예배 시간 보기
          </Link>
        </div>
      </div>
    </section>
  );
}
