import { MongoClient, type Db } from "mongodb";

const uri = process.env.MONGODB_URI;
const databaseName = process.env.MONGODB_DB || "roggers_portfolio";

declare global {
  var __portfolioMongo: Promise<MongoClient> | undefined;
}

export async function getDatabase(): Promise<Db | null> {
  if (!uri) return null;

  if (!global.__portfolioMongo) {
    const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
    global.__portfolioMongo = client.connect();
  }

  try {
    const client = await global.__portfolioMongo;
    return client.db(databaseName);
  } catch (error) {
    global.__portfolioMongo = undefined;
    console.error("MongoDB connection failed", error);
    return null;
  }
}
