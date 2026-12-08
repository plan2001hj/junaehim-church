/* =====================================================================
   사이트 기본 정보 · 연락처 · 메뉴
   글자만 바꾸면 헤더 · 푸터 · 각 페이지에 한꺼번에 반영됩니다.
   ===================================================================== */

export const site = {
  name: "주내힘교회",
  nameEn: "JUNAHIM CHURCH",
  /** 메인 배너 큰 제목 — 쉼표 뒤부터 두 줄로 나뉘어 표시됩니다 */
  tagline: "쉼과 여유, 따뜻함과 꿈이 있는 교회",
  slogan: "그래도 예수, 그래서 함께",
};

export const contact = {
  address: "서울 중구 다산로32 (약수동 844) 남산타운 제2상가 3층",
  zip: "04595",
  phone: "02-2237-5009",
  email: "info@junahim.kr",
  offering: { bank: "KEB하나은행", account: "630-007055-996", holder: "주내힘교회" },
  youtube: "https://www.youtube.com/@JunahimChurch",
  instagram: "https://www.instagram.com/junahimchurch/",
  mapUrl: "https://map.naver.com/p/search/%EC%A3%BC%EB%82%B4%ED%9E%98%EA%B5%90%ED%9A%8C",
};

export type NavItem = {
  /** 페이지 주소 (예: "/about/") */
  href: string;
  label: string;
  /** 하위 메뉴: [주소, 이름] */
  sub?: [string, string][];
  /** true 이면 부서 소개 4열 메가메뉴로 표시 */
  mega?: boolean;
};

/** 상단 메뉴 (GNB) */
export const nav: NavItem[] = [
  {
    href: "/about/",
    label: "교회 소개",
    sub: [
      ["/about/#pastors", "담임목사"],
      ["/about/#staff", "교역자"],
      ["/about/#video", "소개 영상"],
      ["/about/#together", "연합 사역"],
    ],
  },
  {
    href: "/worship/",
    label: "예배 안내",
    sub: [
      ["/worship/#gather", "예배 시간"],
      ["/worship/#faq", "자주 묻는 질문"],
      ["/worship/#location", "오시는 길"],
      ["/worship/#offering", "온라인 헌금"],
    ],
  },
  {
    href: "/sermon/",
    label: "주일 설교",
    sub: [
      ["/sermon/#latest", "최신 설교"],
      ["/sermon/#series-sec", "설교 시리즈"],
      ["/sermon/#archive", "전체 설교"],
    ],
  },
  { href: "/ministry/", label: "부서 소개", mega: true },
  {
    href: "/story/",
    label: "주내힘 이야기",
    sub: [
      ["/story/?cat=교회소식", "교회소식"],
      ["/story/?cat=행사", "행사"],
      ["/story/?cat=교육 및 특강 영상", "교육·특강 영상"],
      ["/story/?cat=서식 및 자료", "자료실"],
    ],
  },
];
