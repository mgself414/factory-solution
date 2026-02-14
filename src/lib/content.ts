import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import type { Axis, IssueItem, SolutionItem } from "./types";

const ROOT = process.cwd();
const ISSUES_DIR = path.join(ROOT, "content", "issues");
const SOLUTIONS_DIR = path.join(ROOT, "content", "solutions");

const IssueFrontmatter = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  oneLiner: z.string().min(1),
  axis: z.enum(["품질", "생산성", "비용"]),
  indicator: z.string().min(1),
  process: z.array(z.enum(["톰슨", "오시", "탈지"])).min(1),
  severity: z.enum(["HIGH", "MID"]).default("MID"),
  cause: z.string().min(1),
  action: z.string().min(1),
  prevention: z.string().min(1),
  solutionSlugs: z.array(z.string().min(1)).default([]),
});

const SolutionFrontmatter = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  oneLiner: z.string().min(1),
  tags: z.array(z.string().min(1)).default([]),
});

async function readMdxFiles(dir: string) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  return entries
    .filter((e) => e.isFile() && e.name.endsWith(".mdx"))
    .map((e) => path.join(dir, e.name));
}

async function parseIssue(filePath: string): Promise<IssueItem> {
  const raw = await fs.readFile(filePath, "utf-8");
  const { data, content } = matter(raw);
  const fm = IssueFrontmatter.parse(data);
  return { ...fm, body: content.trim() };
}

async function parseSolution(filePath: string): Promise<SolutionItem> {
  const raw = await fs.readFile(filePath, "utf-8");
  const { data, content } = matter(raw);
  const fm = SolutionFrontmatter.parse(data);
  return { ...fm, body: content.trim() };
}

export async function getAllIssues(): Promise<IssueItem[]> {
  const files = await readMdxFiles(ISSUES_DIR);
  const items = await Promise.all(files.map(parseIssue));
  const sevRank = { HIGH: 0, MID: 1 } as const;
  return items.sort((a, b) => {
    const r = sevRank[a.severity] - sevRank[b.severity];
    if (r !== 0) return r;
    return a.title.localeCompare(b.title, "ko");
  });
}

export async function getIssueBySlug(slug: string): Promise<IssueItem | null> {
  const file = path.join(ISSUES_DIR, `${slug}.mdx`);
  try {
    return await parseIssue(file);
  } catch {
    return null;
  }
}

export async function getIssuesByAxis(axis: Axis): Promise<IssueItem[]> {
  const all = await getAllIssues();
  return all.filter((i) => i.axis === axis);
}

export async function getIndicatorsByAxis(axis: Axis): Promise<string[]> {
  const issues = await getIssuesByAxis(axis);
  return [...new Set(issues.map((i) => i.indicator))];
}

export async function getAllSolutions(): Promise<SolutionItem[]> {
  const files = await readMdxFiles(SOLUTIONS_DIR);
  const items = await Promise.all(files.map(parseSolution));
  return items.sort((a, b) => a.title.localeCompare(b.title, "ko"));
}

export async function getSolutionBySlug(slug: string): Promise<SolutionItem | null> {
  const file = path.join(SOLUTIONS_DIR, `${slug}.mdx`);
  try {
    return await parseSolution(file);
  } catch {
    return null;
  }
}
