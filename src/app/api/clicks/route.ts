import { getClickCounts } from "@/lib/clicks";

export const dynamic = "force-dynamic";

/** 모든 링크의 현재 클릭 수를 한 번에 돌려준다. 예: { "github": 42, "blog": 3 } */
export async function GET() {
  const counts = await getClickCounts();
  return Response.json(counts, { headers: { "Cache-Control": "no-store" } });
}
