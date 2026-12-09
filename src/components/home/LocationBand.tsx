import Link from "next/link";
import { contact } from "@/data/site";
import { Mk } from "@/components/common/Heading";
import LocationMapArt from "@/components/common/LocationMapArt";

/* 메인 · 오시는 길 요약 — 스타일: src/styles/pages/home/location.css */
export default function LocationBand() {
  return (
    <section className="findus2">
      <div className="wrap">
        <div className="f2txt rv">
          <span className="kicker">Find us</span>
          <h2>
            <Mk>
              약수동
              <br />
              <em>남산타운</em>
            </Mk>
          </h2>
          <p>{contact.address}</p>
          <div className="acts">
            <Link className="btn primary" href="/worship/#location">
              오시는 길 <i>→</i>
            </Link>
            {/* 전화번호 — 누르면 전화 연결 (스타일: location.css 의 .btn.tel) */}
            <a className="btn tel" href={`tel:${contact.phone.replace(/[^0-9]/g, "")}`} aria-label={`전화 걸기 ${contact.phone}`}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.6 3.5h2.6l1.4 4.2-2 1.4a12 12 0 0 0 6.3 6.3l1.4-2 4.2 1.4v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z" />
              </svg>
              {contact.phone}
            </a>
          </div>
        </div>
        <div className="f2map m-pebble rv" aria-hidden="true">
          <LocationMapArt />
        </div>
      </div>
    </section>
  );
}
