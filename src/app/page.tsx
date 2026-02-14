import { getAllIssues, getAllSolutions } from "@/lib/content";
import { AXIS_META, type Axis } from "@/lib/types";
import AxisCard from "@/components/AxisCard";
import SearchBar from "@/components/SearchBar";

export default async function HomePage() {
  const issues = await getAllIssues();
  const solutions = await getAllSolutions();

  const axisCounts: Record<Axis, number> = { "품질": 0, "생산성": 0, "비용": 0 };
  for (const issue of issues) {
    axisCounts[issue.axis]++;
  }

  return (
    <>
      {/* Hero */}
      <section className="text-center mb-12">
        <p className="text-sm text-blue-600 font-medium mb-2">현장형 문제 해결 플랫폼</p>
        <h1 className="text-2xl md:text-3xl font-bold mb-3">
          박스 공장 이슈,<br />3축으로 빠르게 솔루션을 찾습니다
        </h1>
        <p className="text-gray-500 text-sm mb-6 max-w-lg mx-auto">
          생산성·비용·품질 3축으로 이슈를 분류하고, 원인→조치→예방까지 한 번에 확인하세요.
        </p>
        <SearchBar />
        <div className="flex justify-center gap-8 mt-6 text-sm">
          <div className="text-center">
            <span className="text-2xl font-bold text-blue-600">{issues.length}</span>
            <span className="block text-gray-500">등록된 이슈</span>
          </div>
          <div className="text-center">
            <span className="text-2xl font-bold text-blue-600">{solutions.length}</span>
            <span className="block text-gray-500">솔루션</span>
          </div>
          <div className="text-center">
            <span className="text-2xl font-bold text-blue-600">3</span>
            <span className="block text-gray-500">공정 영역</span>
          </div>
        </div>
      </section>

      {/* 3축 카드 */}
      <section className="mb-12">
        <h2 className="text-lg font-bold mb-4">3축 탐색</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(Object.keys(AXIS_META) as Axis[]).map((axis) => (
            <AxisCard
              key={axis}
              axis={axis}
              color={AXIS_META[axis].color}
              icon={AXIS_META[axis].icon}
              description={AXIS_META[axis].description}
              count={axisCounts[axis]}
            />
          ))}
        </div>
      </section>

      {/* 공정별 바로가기 */}
      <section className="mb-12">
        <h2 className="text-lg font-bold mb-4">공정별 바로가기</h2>
        <div className="flex gap-3">
          {(["톰슨", "오시", "탈지"] as const).map((process) => {
            const count = issues.filter((i) => i.process.includes(process)).length;
            return (
              <a
                key={process}
                href={`/search?q=${encodeURIComponent(process)}`}
                className="flex-1 bg-white rounded-lg border border-gray-200 p-4 text-center hover:shadow-md transition-shadow"
              >
                <span className="font-semibold text-sm">{process}</span>
                <span className="block text-xs text-gray-500 mt-1">{count}건</span>
              </a>
            );
          })}
        </div>
      </section>
    </>
  );
}
