// Simple in-memory rate limit (per server instance).
const hits = new Map<string, number[]>();
export function limited(req: Request, key: string, max: number, ms = 60_000) {
  const id = key + (req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local");
  const now = Date.now();
  const recent = (hits.get(id) ?? []).filter((t) => now - t < ms);
  recent.push(now);
  hits.set(id, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > max;
}
