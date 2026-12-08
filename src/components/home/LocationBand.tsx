import Link from "next/link";
import { contact } from "@/data/site";
import { Mk } from "@/components/common/Heading";
import CopyButton from "@/components/common/CopyButton";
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
            <CopyButton className="tlink" text={contact.phone} label={contact.phone} />
          </div>
        </div>
        <div className="f2map m-pebble rv" aria-hidden="true">
          <LocationMapArt />
        </div>
      </div>
    </section>
  );
}
