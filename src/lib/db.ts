import { MongoClient, type Db } from "mongodb";
import dns from "node:dns";

const uri = process.env.MONGODB_URI;
const databaseName = process.env.MONGODB_DB || "roggers_portfolio";

// Some Windows/ISP DNS resolvers refuse Atlas SRV queries even when normal DNS
// lookups work. Atlas still handles authentication and TLS; public resolvers
// are used only to discover the cluster hosts.
if (uri?.startsWith("mongodb+srv://")) {
  dns.setServers(["1.1.1.1", "8.8.8.8"]);
}

declare global {
  var __portfolioMongo: Promise<MongoClient> | undefined;
  var __portfolioMongoUnavailableUntil: number | undefined;
}

export async function getDatabase(): Promise<Db | null> {
  if (!uri) return null;
  if ((global.__portfolioMongoUnavailableUntil || 0) > Date.now()) return null;

  if (!global.__portfolioMongo) {
    const client = new MongoClient(uri, { serverSelectionTimeoutMS: 3000, connectTimeoutMS: 3000 });
    global.__portfolioMongo = client.connect();
  }

  try {
    const client = await global.__portfolioMongo;
    return client.db(databaseName);
  } catch (error) {
    global.__portfolioMongo = undefined;
    global.__portfolioMongoUnavailableUntil = Date.now() + 60_000;
    if (process.env.NODE_ENV !== "development") console.error("MongoDB connection failed", error);
    return null;
  }
}
