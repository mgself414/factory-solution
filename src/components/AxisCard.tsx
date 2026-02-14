import Link from "next/link";

type Props = {
  axis: string;
  color: string;
  icon: string;
  description: string;
  count: number;
};

export default function AxisCard({ axis, color, icon, description, count }: Props) {
  return (
    <Link
      href={`/axis/${encodeURIComponent(axis)}`}
      className="block bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg hover:-translate-y-1 transition-all"
    >
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl"
          style={{ backgroundColor: `${color}15` }}
        >
          {icon}
        </div>
        <div>
          <h3 className="font-bold text-lg" style={{ color }}>{axis}</h3>
          <span className="text-xs text-gray-500">{count}건 등록</span>
        </div>
      </div>
      <p className="text-sm text-gray-600">{description}</p>
    </Link>
  );
}
