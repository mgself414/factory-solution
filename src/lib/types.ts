export type Axis = "품질" | "생산성" | "비용";
export type Process = "톰슨" | "오시" | "탈지";
export type Severity = "HIGH" | "MID";

export type IssueItem = {
  title: string;
  slug: string;
  oneLiner: string;
  axis: Axis;
  indicator: string;
  process: Process[];
  severity: Severity;
  cause: string;
  action: string;
  prevention: string;
  solutionSlugs: string[];
  body: string;
};

export type SolutionItem = {
  title: string;
  slug: string;
  oneLiner: string;
  tags: string[];
  body: string;
};

export const AXIS_META: Record<Axis, { label: string; color: string; icon: string; description: string }> = {
  "품질": {
    label: "품질",
    color: "#ef4444",
    icon: "🔍",
    description: "제품 불량·클레임 직결 이슈",
  },
  "생산성": {
    label: "생산성",
    color: "#3b82f6",
    icon: "⚡",
    description: "정지·셋업·가동률 영향 이슈",
  },
  "비용": {
    label: "비용",
    color: "#22c55e",
    icon: "💰",
    description: "폐기·소모품·유지보수비 이슈",
  },
};

export const INDICATORS: Record<Axis, string[]> = {
  "품질": ["오시불량", "구조불량", "정합불량", "기능부파손", "절단면불량", "표면불량"],
  "생산성": ["설비정지", "셋업시간", "재작업", "설비세팅"],
  "비용": ["폐기/클린비용", "유지보수비"],
};
