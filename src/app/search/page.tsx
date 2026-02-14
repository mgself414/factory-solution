import { getAllIssues } from "@/lib/content";
import IssueCard from "@/components/IssueCard";
import SearchBar from "@/components/SearchBar";

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const query = q.trim().toLowerCase();
  const allIssues = await getAllIssues();

  const results = query
    ? allIssues.filter((issue) => {
        const searchable = [
          issue.title,
          issue.oneLiner,
          issue.cause,
          issue.action,
          issue.prevention,
          issue.indicator,
          ...issue.process,
        ]
          .join(" ")
          .toLowerCase();
        return searchable.includes(query);
      })
    : [];

  return (
    <>
      <section className="mb-8">
        <h1 className="text-2xl font-bold mb-4">검색</h1>
        <SearchBar defaultValue={q} />
      </section>

      {query && (
        <section>
          <p className="text-sm text-gray-500 mb-4">
            &ldquo;{q}&rdquo; 검색 결과: <strong>{results.length}건</strong>
          </p>

          {results.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {results.map((issue) => (
                <IssueCard key={issue.slug} issue={issue} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-400">
              <p className="text-lg mb-2">일치하는 솔루션이 없습니다.</p>
              <p className="text-sm">다른 키워드로 검색해 보세요.</p>
            </div>
          )}
        </section>
      )}
    </>
  );
}
