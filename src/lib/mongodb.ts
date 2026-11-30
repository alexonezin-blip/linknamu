import { MongoClient } from "mongodb";

const globalForMongo = globalThis as unknown as { _mongoClient?: Promise<MongoClient> };

/** MONGODB_URI 가 없으면 null (개발 중 DB 없이도 화면은 동작) */
export function getMongoClient(): Promise<MongoClient> | null {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;
  if (!globalForMongo._mongoClient) {
    globalForMongo._mongoClient = new MongoClient(uri).connect();
  }
  return globalForMongo._mongoClient;
}
