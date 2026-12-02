import { incrementClick, type IncrementResult } from "@/lib/clicks";

const STATUS: Record<IncrementResult, number> = { ok: 200, not_found: 404, unavailable: 503 };

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const { result, count } = await incrementClick(id);
    return Response.json({ ok: result === "ok", result, count }, { status: STATUS[result] });
  } catch {
    return Response.json({ ok: false }, { status: 500 });
  }
}
