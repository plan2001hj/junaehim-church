import Link from "next/link";
import type { CSSProperties } from "react";
import { photos } from "@/data/photos";
import { fmtDate, sermonPhoto, sermons } from "@/data/sermons";
import { Mk } from "@/components/common/Heading";
import { PhotoBox } from "@/components/common/Photo";
import Carousel from "@/components/common/Carousel";
import InlinePlayThumb from "@/components/common/InlinePlayThumb";
import LiveBadge from "@/components/common/LiveBadge";

/* 메인 · 주일 설교 (화면 가득 배경 + 지난 설교 슬라이드) — 스타일: src/styles/pages/home/sermon.css */

/** 배경 사진 (번갈아 나옴) — 2번은 photo_ma-ba-05.jpg 를 좌우로 뒤집은 사본(photo_ma-ba-05_flip.jpg) */
const BACKGROUNDS = [photos.worship_hero3, photos.mb5_flip];

export default function SermonFull() {
  const latest = sermons[0];
  const past = sermons.slice(1, 11);
  /* 지난 설교 사진 순서: 원래 5번·4번 자리 사진을 01·02번으로 올리고, 나머지 사진은 03번부터 원래 순서대로.
     (설교 제목·날짜 순서는 그대로, 사진만 바뀜) 원래대로 되돌리려면 PHOTO_TOP 을 [] 로 */
  const PHOTO_TOP = [4, 3];
  const basePhotos = past.map(sermonPhoto);
  const pastPhotos = [...PHOTO_TOP.map((i) => basePhotos[i]), ...basePhotos.filter((_, i) => !PHOTO_TOP.includes(i))];

  return (
    /* 스크롤할 때 배경 크기가 변하던 효과(data-expand · data-plx)는 뺐습니다 — 배경은 고정된 크기로 보임 */
    <section className="sfs fs">
      <div className="bg vbg" aria-hidden="true">
        {BACKGROUNDS.map((src, i) => (
          <img key={src} src={src} alt="" style={{ "--i": i } as CSSProperties} />
        ))}
      </div>
      <div className="sfs-shade" aria-hidden="true" />
      <LiveBadge label="재생 중 · 음소거" />
      <div className="vprog" aria-hidden="true">
        <i />
      </div>

      {/* 이번 주 설교 */}
      <div className="wrap sfs-ed">
        <div className="sdate rv">
          <span>Sunday Sermon</span>
          <b>{latest.date.slice(5).replace("-", ".")}</b>
          <small>{latest.date.slice(0, 4)}</small>
        </div>
        <div className="stxt rv">
          <h2>
            <Mk>
              주일 <em>설교</em>
            </Mk>
          </h2>
          <p className="sfs-title">{latest.title}</p>
          <Link className="sfs-cta" href={`/sermon/${latest.id}/`}>
            <span className="pi" aria-hidden="true" />
            설교 보기
          </Link>
        </div>
      </div>

      {/* 지난 설교 */}
      <div className="wrap sfs-past">
        <div className="pastlab">
          <span>지난 설교</span>
          <Link href="/sermon/#archive">
            전체 보기 <i>→</i>
          </Link>
        </div>
        <Carousel trackClassName="spast" trackId="pastTrack" prevLabel="이전 설교" nextLabel="다음 설교">
          {past.map((s, i) => (
            <div className="pcard" key={s.id}>
              <InlinePlayThumb sermon={s} className="zoom pth">
                <PhotoBox name={pastPhotos[i]} />
                <span className="pb" aria-hidden="true" />
              </InlinePlayThumb>
              <Link href={`/sermon/${s.id}/`}>
                <small>
                  <em>{String(i + 1).padStart(2, "0")}</em>
                  {fmtDate(s.date)}
                </small>
                <b>{s.title}</b>
              </Link>
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
