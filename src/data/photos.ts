/* =====================================================================
   사진 목록
   사진을 바꾸려면 public/images/site/ 폴더의 파일을 교체하거나,
   아래 경로를 새 파일 이름으로 바꾸면 됩니다.
   ===================================================================== */

/** public 폴더 파일 주소 — 깃허브 페이지처럼 하위 폴더에 올릴 때 앞부분(/junaehim-church)을 자동으로 붙입니다. */
export const asset = (path: string) => (process.env.NEXT_PUBLIC_BASE_PATH || "") + path;

const dir = asset("/images/site/");

export const photos = {
  // 인물 (마커스워십 제공)
  vocal: dir + "photo_vocal.jpg",

  // 공용 분위기 사진
  hero: dir + "photo_hero.jpg",
  congregation: dir + "photo_congregation.jpg",
  pews: dir + "photo_pews.jpg",
  hands: dir + "photo_hands.jpg",
  pray: dir + "photo_pray.jpg",
  sermon: dir + "photo_sermon.jpg",
  gold: dir + "photo_gold.jpg",
  window: dir + "photo_window.jpg",
  stained: dir + "photo_stained.jpg",
  bible: dir + "photo_bible.jpg",
  notes: dir + "photo_notes.jpg",
  welcome: dir + "photo_welcome.jpg",
  living: dir + "photo_living.jpg",
  living2: dir + "photo_living2.jpg",
  kidbible: dir + "photo_kidbible.jpg",
  baby: dir + "photo_baby.jpg",
  offering: dir + "photo_offering.jpg",
  kids2: dir + "photo_kids2.jpg",
  readers: dir + "photo_readers.jpg",
  friends: dir + "photo_friends.jpg",
  friends2: dir + "photo_friends2.jpg",
  family: dir + "photo_family.jpg",
  family2: dir + "photo_family2.jpg",

  // 메인 · 주일 설교 섹션 배경
  sfs_worship: dir + "photo_sfs_worship.jpg",
  sfs_knk10: dir + "photo_sfs_knk10.jpg",
  sfs_2: dir + "photo_sfs_2.jpg",

  // 설교 썸네일
  sth_knk: dir + "photo_sth_knk.jpg",
  sth_knk02: dir + "photo_sth_knk02.jpg",
  sth_3: dir + "photo_sth_3b.jpg",
  sth_new1: dir + "photo_sth_new1b.jpg",
  sth_new2: dir + "photo_sth_new2b.jpg",
  sth_new2b2: dir + "photo_sth_new2b2.jpg",
  worship_hero: dir + "photo_worship_hero.jpg",
  worship_hero3: dir + "photo_worship_hero3.jpg",

  // 메인 · 공동체
  comm_flower: dir + "photo_comm_flower.jpg",
  comm_flower02: dir + "photo_comm_flower02.jpg",
  min_women: dir + "photo_min_women.jpg",
  min_hero: dir + "photo_min_hero.jpg",
  comm_readers2: dir + "photo_comm_readers2.jpg",
  comm_adult3: dir + "photo_comm_adult3.jpg",

  // 메인 배너 (가로 화면용 / _m = 세로 화면용)
  mb1: dir + "photo_ma-ba-01.jpg",
  mb2: dir + "photo_ma-ba-02.jpg",
  mb3: dir + "photo_ma-ba-03.jpg",
  mb4: dir + "photo_ma-ba-04.jpg",
  mb5: dir + "photo_ma-ba-05.jpg",
  // 메인 주일 설교 배경 2번 — photo_ma-ba-05.jpg 를 좌우로 뒤집은 사본
  mb5_flip: dir + "photo_ma-ba-05_flip.jpg",
  teen_worship: dir + "ma-ba-04.png",
  hb0: dir + "photo_hb0.jpg",
  hb1: dir + "photo_hb1.jpg",
  hb1_m: dir + "photo_hb1_m.jpg",
  hb3: dir + "photo_hb3.jpg",
  hb3_m: dir + "photo_hb3_m3.jpg",
  cross_tree: dir + "banner_cross_tree_original.jpg",
  two: dir + "two.png",
  hb4: dir + "photo_hb2n.jpg",
  hb4b: dir + "photo_hb4b.jpg",
  hb4b02: dir + "photo_hb4b02.jpg",
  hb4_m: dir + "photo_hb2n_m.jpg",

  // 메인 · 환영합니다 카드
  join_sermon: dir + "photo_join_sermon_knk10.jpg",
  join_comm: dir + "photo_join_comm3.jpg",
  join_comm1: dir + "photo_join_comm.jpg",
  piano: dir + "photo_piano.jpg",
  p002: dir + "photo_002.png",
  join_svc: dir + "photo_join_svc.jpg",

  // 행사 대표 사진
  ev_kids: dir + "photo_ev_kids.jpg",
  christmas: dir + "christmas.png",

  // 교역자 얼굴 사진 (교회 소개)
  staff_kimnamguk: dir + "photo_staff_kimnamguk.jpg", // 김남국 담임목사
  staff_seochangeuk: dir + "photo_staff_seochangeuk.jpg", // 서찬극 목사
  staff_kimjeonghwan: dir + "photo_staff_kimjeonghwan.jpg", // 김정환 목사
  staff_kimseungheon: dir + "photo_staff_kimseungheon.jpg", // 김승헌 목사
  staff_baeksanghwan: dir + "photo_staff_baeksanghwan.jpg", // 백상환 목사
  staff_parksamuel: dir + "photo_staff_parksamuel.jpg", // 박사무엘 목사
  staff_isaiah: dir + "photo_staff_isaiah.jpg", // 이사야 목사
  staff_jeongdawit: dir + "photo_staff_jeongdawit.jpg", // 정다윗 목사
  staff_kimjiwon: dir + "photo_staff_kimjiwon.jpg", // 김지원 국장
  staff_kimhyeseon: dir + "photo_staff_kimhyeseon.jpg", // 김혜선 전도사
  staff_kwonseulgi: dir + "photo_staff_kwonseulgi.jpg", // 권슬기 전도사
  staff_jeongukhee: dir + "photo_staff_jeongukhee.jpg", // 정욱희 교육전도사
  staff_parkyeonsuk: dir + "photo_staff_parkyeonsuk.jpg", // 박연숙 간사
  staff_sojinyoung: dir + "photo_staff_sojinyoung.jpg", // 소진영 찬양사
} as const;

export type PhotoName = keyof typeof photos;
