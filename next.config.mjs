/** @type {import('next').NextConfig} */
const nextConfig = {
  // `npm run build` 하면 out/ 폴더에 정적 HTML이 만들어집니다. (어느 호스팅에나 그대로 업로드 가능)
  output: "export",
  // 깃허브 페이지처럼 "주소/폴더이름/" 아래에 올릴 때만 쓰는 값입니다. (평소에는 비어 있어 아무 영향이 없습니다)
  basePath: process.env.BASE_PATH || "",
  // 사진·로고 주소 앞에도 같은 값을 붙이기 위해 화면 코드에 넘겨 줍니다. (src/data/photos.ts 의 asset)
  env: { NEXT_PUBLIC_BASE_PATH: process.env.BASE_PATH || "" },
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
