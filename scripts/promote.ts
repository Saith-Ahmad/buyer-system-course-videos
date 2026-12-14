import { config } from "dotenv";
config({ path: ".env.local" });
config();
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { eq } from "drizzle-orm";
import { users } from "../src/lib/db/schema";

const email = process.argv[2]?.toLowerCase();
if (!email) {
  console.error("Usage: npx tsx scripts/promote.ts you@example.com");
  process.exit(1);
}

const db = drizzle({ client: neon(process.env.DATABASE_URL!) });

async function main() {
  const [updated] = await db
    .update(users)
    .set({ role: "admin" })
    .where(eq(users.email, email))
    .returning({ id: users.id, email: users.email, role: users.role });

  if (updated) {
    console.log(`Done: ${updated.email} is now an admin.`);
  } else {
    console.error(`No user found with email "${email}". Sign in first to create the account, then run this again.`);
    process.exit(1);
  }
}
main();
