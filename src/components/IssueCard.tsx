import Link from "next/link";
import type { IssueItem } from "@/lib/types";

type Props = {
  issue: IssueItem;
};

export default function IssueCard({ issue }: Props) {
  return (
    <Link
      href={`/issues/${issue.slug}`}
      className="block bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
    >
      <div className="flex items-center gap-2 mb-2 flex-wrap">
        {issue.process.map((p) => (
          <span key={p} className="text-xs px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full">{p}</span>
        ))}
        <span
          className={`text-xs px-2 py-0.5 rounded-full font-medium ${
            issue.severity === "HIGH"
              ? "bg-red-50 text-red-700"
              : "bg-yellow-50 text-yellow-700"
          }`}
        >
          {issue.severity}
        </span>
      </div>
      <h3 className="font-semibold text-sm mb-1">{issue.title}</h3>
      <p className="text-xs text-gray-500 line-clamp-2">{issue.oneLiner}</p>
    </Link>
  );
}
