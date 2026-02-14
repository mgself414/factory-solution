import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllIssues, getAllSolutions, getIssueBySlug } from "@/lib/content";
import { AXIS_META } from "@/lib/types";

export async function generateStaticParams() {
  const issues = await getAllIssues();
  return issues.map((i) => ({ slug: i.slug }));
}

export default async function IssueDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const issue = await getIssueBySlug(slug);
  if (!issue) return notFound();

  const solutions = await getAllSolutions();
  const relatedSolutions = solutions.filter((s) => issue.solutionSlugs.includes(s.slug));
  const meta = AXIS_META[issue.axis];

  return (
    <>
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-gray-900">홈</Link>
        <span className="mx-2">/</span>
        <Link href={`/axis/${encodeURIComponent(issue.axis)}`} className="hover:text-gray-900">{issue.axis}</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{issue.title}</span>
      </nav>

      {/* Header */}
      <section className="mb-8">
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span
            className="text-xs px-2 py-0.5 rounded-full font-medium text-white"
            style={{ backgroundColor: meta.color }}
          >
            {issue.axis}
          </span>
          <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">{issue.indicator}</span>
          {issue.process.map((p) => (
            <span key={p} className="text-xs px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full">{p}</span>
          ))}
          <span
            className={`text-xs px-2 py-0.5 rounded-full font-medium ${
              issue.severity === "HIGH" ? "bg-red-50 text-red-700" : "bg-yellow-50 text-yellow-700"
            }`}
          >
            {issue.severity}
          </span>
        </div>
        <h1 className="text-2xl font-bold mb-2">{issue.title}</h1>
        <p className="text-gray-600">{issue.oneLiner}</p>
      </section>

      {/* 원인 / 조치 / 예방 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-red-50 rounded-lg p-5 border border-red-100">
          <h2 className="font-bold text-sm text-red-800 mb-2">원인</h2>
          <p className="text-sm text-red-900 whitespace-pre-line">{issue.cause}</p>
        </div>
        <div className="bg-blue-50 rounded-lg p-5 border border-blue-100">
          <h2 className="font-bold text-sm text-blue-800 mb-2">조치방법</h2>
          <p className="text-sm text-blue-900 whitespace-pre-line">{issue.action}</p>
        </div>
        <div className="bg-green-50 rounded-lg p-5 border border-green-100">
          <h2 className="font-bold text-sm text-green-800 mb-2">예방법</h2>
          <p className="text-sm text-green-900 whitespace-pre-line">{issue.prevention}</p>
        </div>
      </div>

      {/* 관련 솔루션 */}
      {relatedSolutions.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-bold mb-4">관련 솔루션</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {relatedSolutions.map((s) => (
              <Link
                key={s.slug}
                href={`/solutions/${s.slug}`}
                className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
              >
                <h3 className="font-semibold text-sm mb-1">{s.title}</h3>
                <p className="text-xs text-gray-500">{s.oneLiner}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 같은 지표의 다른 이슈 */}
      <section>
        <h2 className="text-lg font-bold mb-4">같은 지표의 다른 이슈</h2>
        <div className="flex gap-2 flex-wrap">
          {(await getAllIssues())
            .filter((i) => i.indicator === issue.indicator && i.slug !== issue.slug)
            .map((i) => (
              <Link
                key={i.slug}
                href={`/issues/${i.slug}`}
                className="text-sm px-3 py-1.5 bg-white border border-gray-200 rounded-lg hover:bg-gray-50"
              >
                {i.title}
              </Link>
            ))}
        </div>
      </section>
    </>
  );
}
