export const categories = ["Machine learning", "AI agents", "AI applications", "Engineering"] as const;
export type Category = typeof categories[number];

export type Milestone = {
  id: string;
  date: string;
  title: string;
  project: string;
  category: Category;
  summary: string;
  lesson: string;
  tags: string[];
  evidence: {label: string; url: string};
};

export function validateArchive(records: unknown): records is Milestone[] {
  if (!Array.isArray(records)) return false;
  const ids = new Set<string>();
  for (const r of records) {
    if (!r || typeof r !== "object") return false;
    const m = r as Partial<Milestone>;
    if (![m.id,m.date,m.title,m.project,m.summary,m.lesson].every(x=>typeof x==="string" && x.trim())) return false;
    if (!m.id || ids.has(m.id) || !m.date || !/^2026-\d{2}-\d{2}$/.test(m.date)) return false;
    const t = new Date(m.date + "T00:00:00Z");
    if (!Number.isFinite(t.getTime()) || t.toISOString().slice(0,10) !== m.date) return false;
    if (!m.category || !categories.includes(m.category)) return false;
    if (!Array.isArray(m.tags) || !m.tags.length || !m.tags.every(x=>typeof x==="string" && x.trim())) return false;
    if (!m.evidence || typeof m.evidence.label!=="string" || !m.evidence.label.trim() || typeof m.evidence.url!=="string" || !/^https:\/\/github\.com\/tafeemamair\/[A-Za-z0-9_.-]+\/commit\/[0-9a-f]{40}$/.test(m.evidence.url)) return false;
    ids.add(m.id);
  }
  return true;
}

export function selectMilestones(records: Milestone[], category: Category | "All", query: string, order: "oldest" | "newest" = "oldest") {
  const needle = query.trim().toLowerCase();
  return records.filter(m => (category === "All" || m.category === category) &&
    (!needle || [m.title,m.project,m.summary,m.category,...m.tags].join(" ").toLowerCase().includes(needle)))
    .sort((a,b)=>(order==="oldest"?1:-1)*a.date.localeCompare(b.date));
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {day:"2-digit",month:"short",year:"numeric",timeZone:"UTC"}).format(new Date(date+"T00:00:00Z"));
}
