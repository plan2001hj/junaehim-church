import Link from "next/link";
import type { CSSProperties } from "react";
import { seriesMessages, type Series } from "@/data/sermons";
import { Photo } from "./Photo";
import { ILLUS, IllusArt, LineArt } from "./SeriesArt";

/** 시리즈 표지 (사진형 · 질감 일러스트형 · 선 일러스트형) */
export function SeriesCover({ series }: { series: Series }) {
  const title = (
    <span className="cvt">
      <b>{series.en}</b>
      <i>{series.title}</i>
    </span>
  );

  if (series.coverStyle === "illus") {
    const ink = (ILLUS[series.art ?? ""] ?? ILLUS.mountains).ink;
    return (
      <div className="scover cv-illus" style={{ "--cink": ink } as CSSProperties}>
        <IllusArt kind={series.art ?? "mountains"} />
        {title}
      </div>
    );
  }

  if (series.coverStyle === "line") {
    return (
      <div className="scover cv-line">
        <div className="lart">
          <LineArt kind={series.art ?? "hands"} />
        </div>
        <span className="vline" aria-hidden="true" />
        {title}
      </div>
    );
  }

  return (
    <div className="scover cv-photo">
      <div className="bg">{series.photo && <Photo name={series.photo} />}</div>
      {title}
    </div>
  );
}

/** 시리즈 카드: 표지 + 제목 + 편수 (누르면 시리즈 상세로 이동) */
export default function SeriesCard({ series }: { series: Series }) {
  const count = seriesMessages(series).length;
  return (
    <Link className={count ? "scard2 rv" : "scard2 rv soon"} href={`/sermon/series/${series.id}/`}>
      <SeriesCover series={series} />
      <b>{series.title}</b>
      <small>{count ? `${count}개의 설교` : "설교 등록 예정"}</small>
    </Link>
  );
}
