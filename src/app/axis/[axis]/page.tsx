import Link from "next/link";
import { getAllIssues } from "@/lib/content";
import { AXIS_META, INDICATORS, type Axis } from "@/lib/types";
import IssueCard from "@/components/IssueCard";

export async function generateStaticParams() {
  return [
    { axis: "품질" },
    { axis: "생산성" },
    { axis: "비용" },
  ];
}

export default async function AxisPage({ params }: { params: Promise<{ axis: string }> }) {
  const { axis: rawAxis } = await params;
  const axis = decodeURIComponent(rawAxis) as Axis;
  const meta = AXIS_META[axis];
  if (!meta) return <p>존재하지 않는 축입니다.</p>;

  const allIssues = await getAllIssues();
  const axisIssues = allIssues.filter((i) => i.axis === axis);
  const indicators = INDICATORS[axis];

  return (
    <>
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-gray-900">홈</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900 font-medium">{axis}</span>
      </nav>

      {/* Header */}
      <section className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">{meta.icon}</span>
          <h1 className="text-2xl font-bold" style={{ color: meta.color }}>{axis}</h1>
          <span className="text-sm text-gray-500 ml-auto">{axisIssues.length}건</span>
        </div>
        <p className="text-gray-600 text-sm">{meta.description}</p>
      </section>

      {/* 지표별 이슈 목록 */}
      {indicators.map((indicator) => {
        const indicatorIssues = axisIssues.filter((i) => i.indicator === indicator);
        if (indicatorIssues.length === 0) return null;
        return (
          <section key={indicator} className="mb-8" id={indicator}>
            <h2 className="text-base font-bold mb-3 flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full inline-block"
                style={{ backgroundColor: meta.color }}
              />
              {indicator}
              <span className="text-xs text-gray-400 font-normal">{indicatorIssues.length}건</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {indicatorIssues.map((issue) => (
                <IssueCard key={issue.slug} issue={issue} />
              ))}
            </div>
          </section>
        );
      })}

      {/* 이슈가 없는 지표 */}
      {indicators.map((indicator) => {
        const indicatorIssues = axisIssues.filter((i) => i.indicator === indicator);
        if (indicatorIssues.length > 0) return null;
        return (
          <section key={indicator} className="mb-4" id={indicator}>
            <h2 className="text-base font-bold mb-2 flex items-center gap-2 text-gray-400">
              <span className="w-2 h-2 rounded-full inline-block bg-gray-300" />
              {indicator}
            </h2>
            <p className="text-sm text-gray-400 ml-4">아직 등록된 이슈가 없습니다.</p>
          </section>
        );
      })}
    </>
  );
}
