const maxScore = Number.MAX_SAFE_INTEGER;

export function parseScore(body: unknown): number | null {
  if (typeof body !== "object" || body === null) return null;

  const score = (body as { score?: unknown }).score;
  if (typeof score !== "number" || !Number.isInteger(score)) return null;
  if (score < 0 || score > maxScore) return null;

  return score;
}
