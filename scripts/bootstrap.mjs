import nextEnv from "@next/env";
const { loadEnvConfig } = nextEnv;
import { MongoClient } from "mongodb";
import dns from "node:dns";
import { scryptSync, randomBytes } from "node:crypto";
import { readFileSync } from "node:fs";
import ts from "typescript";
loadEnvConfig(process.cwd());
for (const key of [
  "MONGODB_URI",
  "ADMIN_EMAIL",
  "ADMIN_PASSWORD",
  "AUTH_SECRET",
])
  if (!process.env[key]) throw Error(`Missing ${key}`);
if (process.env.AUTH_SECRET.length < 32)
  throw Error("AUTH_SECRET must have at least 32 characters.");
if (process.env.MONGODB_URI.startsWith("mongodb+srv://")) {
  try {
    await dns.promises.resolveSrv(
      "_mongodb._tcp." + new URL(process.env.MONGODB_URI).hostname,
    );
  } catch {
    dns.setServers(
      (process.env.MONGODB_DNS_SERVERS || "1.1.1.1,8.8.8.8").split(","),
    );
  }
}
const compiled = ts.transpileModule(
  readFileSync("src/lib/defaults.ts", "utf8"),
  { compilerOptions: { module: ts.ModuleKind.CommonJS } },
).outputText;
const output = { exports: {} };
new Function("exports", "module", compiled)(output.exports, output);
const client = new MongoClient(process.env.MONGODB_URI, {
  serverSelectionTimeoutMS: 20000,
});
try {
  await client.connect();
  const db = client.db(process.env.MONGODB_DB || "eric_ayamba");
  const site = await db.collection("site").updateOne(
    { _id: "eric-ayamba" },
    {
      $setOnInsert: {
        ...output.exports.defaultSiteData,
        updatedAt: new Date().toISOString(),
      },
    },
    { upsert: true },
  );
  for (const project of output.exports.defaultSiteData.projects)
    await db
      .collection("site")
      .updateOne(
        { _id: "eric-ayamba", "projects.id": { $ne: project.id } },
        { $push: { projects: project } },
      );
  await db
    .collection("site")
    .updateOne(
      {
        _id: "eric-ayamba",
        profileImage: {
          $in: [
            "/images/eric-ayamba.webp",
            "/images/eric-ayamba-portrait.webp",
          ],
        },
      },
      { $set: { profileImage: "/images/eric-profile.webp" } },
    );
  const email = process.env.ADMIN_EMAIL.trim().toLowerCase();
  const salt = randomBytes(16).toString("hex");
  await db.collection("admins").createIndex({ email: 1 }, { unique: true });
  await db.collection("admins").updateOne(
    { email },
    {
      $set: {
        email,
        salt,
        passwordHash: scryptSync(process.env.ADMIN_PASSWORD, salt, 64).toString(
          "hex",
        ),
        role: "admin",
        updatedAt: new Date().toISOString(),
      },
    },
    { upsert: true },
  );
  await db.collection("messages").createIndex({ createdAt: -1 });
  console.log(
    "Database initialized. Portfolio:",
    site.upsertedCount ? "created" : "preserved",
    "Admin credentials: synchronized as a salted password hash.",
  );
} finally {
  await client.close();
}
