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

export async function incrementClick(id: string): Promise<IncrementResult> {
  if (!LINKS.some((l) => l.id === id)) return "not_found";
  const col = await collection();
  if (!col) return "unavailable";
  await col.updateOne({ _id: id }, { $inc: { count: 1 } }, { upsert: true });
  return "ok";
}
