import { getMongoClient } from "./mongodb";
import { LINKS } from "./links";

type ClickDoc = { _id: string; count: number };

async function collection() {
  const client = getMongoClient();
  if (!client) return null;
  return (await client).db(process.env.MONGODB_DB ?? "linknamu").collection<ClickDoc>("clicks");
}

export async function getClickCounts(): Promise<Record<string, number>> {
  try {
    const col = await collection();
    if (!col) return {};
    const docs = await col.find().toArray();
    return Object.fromEntries(docs.map((d) => [d._id, d.count]));
  } catch {
    return {};
  }
}

/** "not_found": 없는 링크 id, "unavailable": DB 미설정(MONGODB_URI 없음) */
export type IncrementResult = "ok" | "not_found" | "unavailable";

/** 클릭 수를 1 올리고, 성공하면 올린 뒤의 값(count)도 함께 돌려준다 */
export async function incrementClick(id: string): Promise<{ result: IncrementResult; count?: number }> {
  if (!LINKS.some((l) => l.id === id)) return { result: "not_found" };
  const col = await collection();
  if (!col) return { result: "unavailable" };
  const doc = await col.findOneAndUpdate(
    { _id: id },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  return { result: "ok", count: doc?.count };
}
