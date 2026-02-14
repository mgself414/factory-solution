import { getAllIssues } from "@/lib/content";
import { AXIS_META, type Axis } from "@/lib/types";
import IssueCard from "@/components/IssueCard";
import SearchBar from "@/components/SearchBar";

export default async function IssuesPage() {
  const issues = await getAllIssues();

  const grouped: Record<Axis, typeof issues> = { "품질": [], "생산성": [], "비용": [] };
  for (const issue of issues) {
    grouped[issue.axis].push(issue);
  }

  return (
    <>
      <section className="mb-8">
        <h1 className="text-2xl font-bold mb-2">전체 이슈</h1>
        <p className="text-gray-500 text-sm mb-4">등록된 {issues.length}개 이슈를 3축별로 확인하세요.</p>
        <SearchBar />
      </section>

      {(Object.keys(grouped) as Axis[]).map((axis) => (
        <section key={axis} className="mb-8">
          <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
            <span className="text-xl">{AXIS_META[axis].icon}</span>
            <span style={{ color: AXIS_META[axis].color }}>{axis}</span>
            <span className="text-xs text-gray-400 font-normal">{grouped[axis].length}건</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {grouped[axis].map((issue) => (
              <IssueCard key={issue.slug} issue={issue} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
