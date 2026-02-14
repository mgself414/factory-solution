import Link from "next/link";
import { getAllSolutions } from "@/lib/content";

export default async function SolutionsPage() {
  const solutions = await getAllSolutions();

  return (
    <>
      <section className="mb-8">
        <h1 className="text-2xl font-bold mb-2">솔루션</h1>
        <p className="text-gray-500 text-sm">{solutions.length}개 솔루션 카테고리</p>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {solutions.map((s) => (
          <Link
            key={s.slug}
            href={`/solutions/${s.slug}`}
            className="bg-white rounded-lg border border-gray-200 p-5 hover:shadow-md transition-shadow"
          >
            <h3 className="font-bold text-sm mb-2">{s.title}</h3>
            <p className="text-xs text-gray-500 mb-3">{s.oneLiner}</p>
            <div className="flex flex-wrap gap-1">
              {s.tags.slice(0, 4).map((t) => (
                <span key={t} className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">{t}</span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
