import { MongoClient, type Db } from "mongodb";
import dns from "node:dns";
const uri = process.env.MONGODB_URI;
const databaseName = process.env.MONGODB_DB || "eric_ayamba";
declare global {
  var __ericMongo: Promise<MongoClient> | undefined;
}
async function connect() {
  if (uri?.startsWith("mongodb+srv://")) {
    try {
      const resolver = new dns.promises.Resolver({ timeout: 1500, tries: 1 });
      await resolver.resolveSrv(`_mongodb._tcp.${new URL(uri).hostname}`);
    } catch {
      dns.setServers(
        (process.env.MONGODB_DNS_SERVERS || "1.1.1.1,8.8.8.8")
          .split(",")
          .map((x) => x.trim()),
      );
    }
  }
  const client = new MongoClient(uri!, {
    serverSelectionTimeoutMS: 15000,
    connectTimeoutMS: 10000,
  });
  try {
    return await client.connect();
  } catch (error) {
    await client.close();
    throw error;
  }
}
export async function getDatabase(): Promise<Db | null> {
  if (!uri) return null;
  if (!global.__ericMongo) global.__ericMongo = connect();
  try {
    return (await global.__ericMongo).db(databaseName);
  } catch {
    global.__ericMongo = undefined;
    throw new Error(
      "The database is unavailable. Check the MongoDB connection and network access settings.",
    );
  }
}
