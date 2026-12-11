import { notFound } from "next/navigation";
import { findSeries, seriesList, seriesMessages } from "@/data/sermons";
import WatchView from "@/components/sermon/WatchView";

/* 시리즈 상세 페이지 ( /sermon/series/시리즈id/ ) — 그 시리즈의 가장 최근 설교부터 보여줍니다 */

export const dynamicParams = false;
export const generateStaticParams = () => seriesList.map((s) => ({ id: s.id }));

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const series = findSeries((await params).id);
  return { title: `${series?.title ?? "설교 시리즈"} | 주내힘교회` };
}

export default async function SeriesPage({ params }: { params: Promise<{ id: string }> }) {
  const series = findSeries((await params).id);
  if (!series) notFound();
  return <WatchView sermon={seriesMessages(series)[0] ?? null} series={series} seriesPage />;
}
