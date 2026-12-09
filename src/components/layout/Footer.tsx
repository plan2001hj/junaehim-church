import Link from "next/link";
import { contact, nav, site } from "@/data/site";
import { asset } from "@/data/photos";
import CopyButton from "@/components/common/CopyButton";

/* 하단 푸터 — 스타일: src/styles/layout/footer.css */
export default function Footer() {
  return (
    <footer id="footer">
      <div className="wrap">
        <div className="fgrid">
          {/* 로고 · 주소 · SNS */}
          <div>
            <div className="logo logo-img" style={{ marginBottom: 16 }}>
              <img src={asset("/images/logo_white.svg")} alt={site.name} />
            </div>
            <p className="fct-pc">
              {contact.address}
              <br />
              우편번호 {contact.zip}
            </p>
            <p className="fct-pc" style={{ marginTop: 8 }}>
              {contact.phone} · {contact.email}
            </p>
            {/* 핸드폰(768px 이하)에서만 보이는 연락처 목록 — 스타일: footer.css 의 .fct */}
            <ul className="fct">
              <li>
                <i aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
                </i>
                <span>
                  {/* 괄호 안(약수동 844)은 줄이 갈리지 않게 */}
                  {contact.address.replace(/\([^)]*\)/, (m) => m.replace(/ /g, "\u00a0"))}
                  <small>우편번호 {contact.zip}</small>
                </span>
              </li>
              <li>
                <i aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M5 4h3.5l1.8 4.4-2.3 1.4a11 11 0 0 0 6.2 6.2l1.4-2.3L20 15.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>
                </i>
                <a href={`tel:${contact.phone.replace(/[^0-9]/g, "")}`}>{contact.phone}</a>
              </li>
              <li>
                <i aria-hidden="true">
                  <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M4 7l8 6 8-6" /></svg>
                </i>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
            </ul>
            <Sns className="sns sns-pc" />
          </div>

          <div>
            <h5>교회</h5>
            <ul>
              {nav.slice(0, 3).map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/about/#pastors">교역자 소개</Link>
              </li>
              <li>
                <Link href="/welcome/">처음 오셨나요?</Link>
              </li>
            </ul>
          </div>

          <div>
            <h5>공동체</h5>
            <ul>
              {nav.slice(3).map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5>온라인 헌금</h5>
            <p>{contact.offering.bank}</p>
            <div className="acct" style={{ marginTop: 4 }}>
              <b>{contact.offering.account}</b>
              <CopyButton className="copy" text={contact.offering.account} label="복사" />
            </div>
            <p style={{ marginTop: 6 }}>예금주 {contact.offering.holder}</p>
          </div>
        </div>

        <div className="copyr">
          <span>© 2026 {site.name}. All rights reserved. </span>
          <span>{site.slogan}</span>
          {/* 핸드폰: SNS 아이콘을 맨 아래 오른쪽에 */}
          <Sns className="sns sns-mo" />
        </div>
      </div>
    </footer>
  );
}

/** 유튜브 · 인스타그램 · 카카오톡 아이콘 묶음 */
function Sns({ className }: { className: string }) {
  return (
      <div className={className}>
        <a href={contact.youtube} target="_blank" rel="noopener" aria-label="유튜브">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.3-1.2.4-2.5.4-3.8s-.1-2.6-.4-3.8zM10 15V9l5.2 3z" fill="currentColor" />
          </svg>
        </a>
        <a href={contact.instagram} target="_blank" rel="noopener" aria-label="인스타그램">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" />
          </svg>
        </a>
        {/* 카카오톡 채널 주소가 정해지면 href 를 넣어 주세요 */}
        <a className="tbd" aria-label="카카오톡 채널 (예정)" title="카카오톡 채널 URL 필요">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 4C7 4 3 7.1 3 11c0 2.5 1.7 4.7 4.2 5.9l-.9 3.3c-.1.3.3.6.6.4l3.9-2.6c.4 0 .8.1 1.2.1 5 0 9-3.1 9-7S17 4 12 4z" fill="currentColor" />
          </svg>
        </a>
      </div>
  );
}
