import { config } from "dotenv";
config({ path: ".env.local" });
config();
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { type Accent, modules } from "../src/lib/db/schema";

const db = drizzle({ client: neon(process.env.DATABASE_URL!) });

const raw: { title: string; eyebrow: string; accent: Accent; description: string }[] = [
  { title: "Start here", eyebrow: "Orientation", accent: "slate", description: "The three players, how the card works, and how to use these lessons." },
  { title: "Getting in touch", eyebrow: "Stages 1 to 3", accent: "blue", description: "New Lead, Contact Attempted and Connected: from first contact to a booked meeting." },
  { title: "The meeting", eyebrow: "Stages 4 to 7", accent: "violet", description: "Consultation, missed meetings, the intake form and the presentation." },
  { title: "Becoming a client & approval", eyebrow: "Stages 8 to 11", accent: "green", description: "New Client and the three approval steps." },
  { title: "Finding the home", eyebrow: "Stages 12 to 15", accent: "amber", description: "Matching properties, the buyer's top 3 homes, offers and deal structuring." },
  { title: "From contract to keys", eyebrow: "Stages 16 to 20", accent: "teal", description: "Under Contract, the transaction team, closing and handing over the keys." },
  { title: "Exits & anytime", eyebrow: "Any stage", accent: "slate", description: "Lost, Disqualified and the things you can do at any point." },
  { title: "The 5 forms", eyebrow: "Pictures + contents", accent: "amber", description: "Every form the buyer fills, what it asks and where the answers go." },
  { title: "Money", eyebrow: "4 payments", accent: "green", description: "Initial fee, earnest money, down payment and fee balance." },
  { title: "Rules & outside the system", eyebrow: "Read before you start", accent: "red", description: "Golden rules and the work that happens outside the system." },
];

const data = raw.map((m, i) => ({
  ...m,
  position: i,
  slug: m.title.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
}));

async function main() {
  await db.insert(modules).values(data).onConflictDoNothing({ target: modules.slug });
  console.log(`Seeded ${data.length} modules.`);
}
main();
