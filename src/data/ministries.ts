/* =====================================================================
   부서 소개 — 교육부 · 청년부 · 장년부 · 자치회
   ===================================================================== */
import type { PhotoName } from "./photos";

export type GroupId = "edu" | "youth" | "adult" | "assoc";

export const ministryGroups: { id: GroupId; label: string; intro: string; photo: PhotoName }[] = [
  { id: "edu", label: "교육부", intro: "다섯 마을에서 함께 예배하고 자라갑니다.", photo: "comm_flower02" },
  { id: "youth", label: "청년부", intro: "세 공동체가 말씀으로 청년의 시간을 채웁니다.", photo: "friends" },
  { id: "adult", label: "장년부", intro: "교구별로 삶을 나누고 서로를 세워갑니다.", photo: "join_comm1" },
  { id: "assoc", label: "자치회", intro: "세대별로 함께 고민하고 중보합니다.", photo: "family" },
];

export type Ministry = {
  group: GroupId;
  name: string;
  sub: string;
  age: string | null;
  staff: string[];
  motto?: string;
  points: string[];
  photo: PhotoName;
};

export const ministries: Ministry[] = [
  { group: "edu", name: "씨앗마을", sub: "유아부", age: "4세 – 5세", staff: ["박연숙 간사"], photo: "comm_flower", points: ["예배와 기도의 습관을 기릅니다.", "함께 예배하고 놀며 자랍니다.", "부모와 함께 양육합니다."] },
  { group: "edu", name: "새싹마을", sub: "유치부", age: "6세 – 7세", staff: ["정욱희 전도사"], photo: "comm_flower02", points: ["말씀으로 신앙의 기초를 다집니다.", "함께 예배하고 놀며 자랍니다.", "부모와 소통하며 양육합니다."] },
  { group: "edu", name: "꽃마을", sub: "초등 1부", age: "8세 – 9세", staff: ["권슬기 전도사"], photo: "offering", points: ["바른 신앙을 삶으로 실천합니다.", "함께 예배하고 놀며 자랍니다.", "부모와 소통하며 양육합니다."] },
  { group: "edu", name: "열매마을", sub: "초등 2부", age: "10세 – 13세", staff: ["김혜선 전도사"], photo: "ev_kids", points: ["하나님을 만나 제자로 자랍니다.", "함께 예배하고 놀며 자랍니다.", "부모와 소통하며 양육합니다."] },
  { group: "edu", name: "예썰마을", sub: "청소년부", age: "14세 – 19세", staff: ["정다윗 목사"], photo: "teen_worship", points: ["성경적 가치관을 세우고 제자로 자랍니다.", "함께 예배하고 놀며 자랍니다.", "부모와 소통하며 양육합니다."] },
  { group: "youth", name: "청년 1부", sub: "청년부", age: "20세 – 29세", staff: ["이사야 목사"], photo: "piano", points: ["청년기의 시작을 하나님 말씀으로 채워 갑니다.", "샘터 모임을 통해서 연합과 순종을 배워 갑니다."] },
  { group: "youth", name: "청년 2부", sub: "청년부", age: "30세 – 39세", staff: ["박사무엘 목사"], photo: "min_hero", motto: "Break through(돌파하다)", points: ["예수를 알고, 예수로 살고, 예수를 나타내는 믿음의 공동체입니다."] },
  { group: "youth", name: "드림공동체", sub: "청년부", age: "40세 –", staff: ["김지원 국장"], photo: "living2", points: ["40대 이상 싱글들이 그리스도 안에서 꿈꾸는 공동체입니다."] },
  { group: "adult", name: "장년부", sub: "1~4교구", age: null, staff: ["1,2교구 김승헌 목사", "3교구 김정환 목사", "4교구 백상환 목사"], photo: "join_comm1", points: ["하나님이 세우실 아름다운 가정을 꿈꾸는 공동체입니다.", "말씀으로 삶을 나누고, 기도와 섬김으로 서로를 세웁니다.", "가정과 일터에서 영향력 있는 하나님의 사람으로 삽니다."] },
  { group: "assoc", name: "남성 자치회", sub: "자치회", age: "요셉(~38세) · 바나바(~45세) · 보아스(~57세) · 에녹(58세~)", staff: [], photo: "hb4b", points: ["삶 속의 문제를 신앙 안에서 고민합니다.", "혼자가 아니라 함께 싸우고 함께 고민합니다."] },
  { group: "assoc", name: "여성 자치회", sub: "자치회", age: "에스더(~38세) · 리브가(~45세) · 루디아(~57세) · 유니게(58세~)", staff: [], photo: "family", points: ["같이 갑니다. 서로 중보합니다. 함께 고민합니다.", "자녀와 가정, 나라와 세계를 위해 중보합니다."] },
];

export const ministriesOf = (group: GroupId) => ministries.filter((m) => m.group === group);

/** 메인 페이지 "세대마다 함께 자라갑니다" 여섯 카드 */
export const homeCommunities: {
  /** 위치용 클래스 (j1~j6) */
  pos: string;
  /** 사진 모양 (m-blob · m-arch · m-brush · m-pebble · 빈 값=기본 사각) */
  mask: string;
  age: string;
  label: string;
  title: string;
  photo: PhotoName;
  group: GroupId;
}[] = [
  { pos: "j1", mask: "m-blob", age: "4–7세", label: "유아·유치부", title: "씨앗 · 새싹마을", photo: "comm_flower02", group: "edu" },
  { pos: "j2", mask: "", age: "8–13세", label: "초등부", title: "꽃 · 열매마을", photo: "offering", group: "edu" },
  { pos: "j3", mask: "m-arch", age: "14–19세", label: "청소년부", title: "예썰마을", photo: "comm_readers2", group: "edu" },
  { pos: "j4", mask: "m-brush", age: "20–39세", label: "청년부", title: "청년 1 · 2부", photo: "friends", group: "youth" },
  { pos: "j5", mask: "m-pebble", age: "40세 이상", label: "싱글", title: "드림공동체", photo: "living2", group: "youth" },
  { pos: "j6", mask: "", age: "1–4교구", label: "장년·자치회", title: "장년부 · 자치회", photo: "comm_adult3", group: "adult" },
];
