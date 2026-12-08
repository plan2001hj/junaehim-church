import { photos, type PhotoName } from "@/data/photos";

/** 사진 한 장 (배경·썸네일용) */
export function Photo({ name }: { name: PhotoName }) {
  return <img className="pimg" src={photos[name]} alt="" decoding="async" />;
}

/** 사진 상자 — 카드 썸네일처럼 틀 안에 사진을 채울 때 */
export function PhotoBox({ name }: { name: PhotoName }) {
  return (
    <div className="ph art">
      <Photo name={name} />
    </div>
  );
}

/** 인물 사진 */
export function Portrait({ name, alt }: { name: PhotoName; alt: string }) {
  return (
    <div className="ph photo">
      <img src={photos[name]} alt={alt} />
    </div>
  );
}

/** 사진이 없을 때 이름만 보여주는 타일 */
export function NameTile({ name, big }: { name: string; big?: boolean }) {
  return (
    <div className={big ? "ph mono big" : "ph mono"}>
      <span>{name}</span>
    </div>
  );
}
