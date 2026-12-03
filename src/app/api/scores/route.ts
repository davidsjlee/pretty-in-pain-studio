import { parseScore } from "@/lib/scores/parse";
import { scoreStore } from "@/lib/scores/store";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const score = parseScore(body);
  if (score === null) {
    return Response.json(
      { ok: false, error: "Score must be a non-negative integer" },
      { status: 400 },
    );
  }

  const result = await scoreStore.save({
    score,
    submittedAt: new Date().toISOString(),
  });

  return Response.json({ ok: true, stored: result.stored });
}
