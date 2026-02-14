import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllIssues, getAllSolutions, getSolutionBySlug } from "@/lib/content";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import IssueCard from "@/components/IssueCard";

export async function generateStaticParams() {
  const solutions = await getAllSolutions();
  return solutions.map((s) => ({ slug: s.slug }));
}

export default async function SolutionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = await getSolutionBySlug(slug);
  if (!solution) return notFound();

  const allIssues = await getAllIssues();
  const relatedIssues = allIssues.filter((i) => i.solutionSlugs.includes(slug));

  return (
    <>
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-gray-900">홈</Link>
        <span className="mx-2">/</span>
        <Link href="/solutions" className="hover:text-gray-900">솔루션</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{solution.title}</span>
      </nav>

      <section className="mb-8">
        <h1 className="text-2xl font-bold mb-2">{solution.title}</h1>
        <p className="text-gray-600 mb-3">{solution.oneLiner}</p>
        <div className="flex flex-wrap gap-1">
          {solution.tags.map((t) => (
            <span key={t} className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">{t}</span>
          ))}
        </div>
      </section>

      {solution.body && (
        <section className="mb-8 bg-white rounded-lg border border-gray-200 p-6 prose prose-sm max-w-none">
          <MDXRemote source={solution.body} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
        </section>
      )}

      {relatedIssues.length > 0 && (
        <section>
          <h2 className="text-lg font-bold mb-4">이 솔루션으로 해결 가능한 이슈</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {relatedIssues.map((issue) => (
              <IssueCard key={issue.slug} issue={issue} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
