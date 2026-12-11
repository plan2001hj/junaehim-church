// npm run build 뒤에 자동 실행 — 페이지 이동용 데이터 파일 이름 맞추기
//
// next build(정적 내보내기)는 페이지 이동 때 쓰는 데이터를
//   out/sermon/series/ruth/__next.sermon/series/$d$id/__PAGE__.txt  (폴더 안)
// 처럼 만들지만, 브라우저는
//   out/sermon/series/ruth/__next.sermon.series.$d$id.__PAGE__.txt  (점으로 이은 이름)
// 을 요청합니다. 깃허브 페이지에서는 이 파일이 없어(404) 설교 시리즈 등을 눌러도
// 넘어가지 않거나 늦게 넘어갈 수 있어, 점으로 이은 이름의 복사본을 함께 만들어 둡니다.
import { readdirSync, statSync, copyFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";
let copied = 0;

function collect(dir, parts, routeDir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) collect(p, [...parts, name], routeDir);
    else {
      const flat = join(routeDir, [...parts, name].join("."));
      if (!existsSync(flat)) {
        copyFileSync(p, flat);
        copied++;
      }
    }
  }
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith("__next.")) collect(p, [name], dir);
    else walk(p);
  }
}

if (existsSync(OUT)) {
  walk(OUT);
  console.log(`flatten-segments: ${copied}개 파일 복사`);
}
