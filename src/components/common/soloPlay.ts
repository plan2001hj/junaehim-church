/**
 * 한 번에 하나만 재생 — 페이지 안의 설교 플레이어(최신 설교 큰 화면 · 썸네일 바로 재생)가 함께 씀
 * 새로 재생하는 쪽이 claimPlay(멈추는 함수) 를 부르면, 그 전에 재생 중이던 쪽은 멈춤(대표 사진/썸네일로 돌아감).
 * 실제 유튜브 영상끼리는 YtFrame.tsx 가 추가로 일시정지를 보냅니다.
 */
let stopCurrent: (() => void) | null = null;

export function claimPlay(stop: () => void) {
  if (stopCurrent && stopCurrent !== stop) stopCurrent();
  stopCurrent = stop;
}

export function releasePlay(stop: () => void) {
  if (stopCurrent === stop) stopCurrent = null;
}
