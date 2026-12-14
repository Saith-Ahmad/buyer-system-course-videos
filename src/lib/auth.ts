import "server-only";
import { auth, currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { users } from "@/lib/db/schema";

export type Viewer = {
  id: string;
  name: string;
  image: string | null;
  isAdmin: boolean;
};

export async function getViewer(): Promise<Viewer | null> {
  const { userId } = await auth();
  if (!userId) return null;
  const user = await currentUser();
  if (!user) return null;

  const email =
    user.primaryEmailAddress?.emailAddress ??
    user.emailAddresses[0]?.emailAddress;
  if (!email) return null;

  const name =
    [user.firstName, user.lastName].filter(Boolean).join(" ") ||
    user.username ||
    email.split("@")[0] ||
    "Member";

  const db = getDb();
  let dbUser = await db.query.users.findFirst({
    where: eq(users.id, userId),
  });

  if (!dbUser) {
    const [inserted] = await db
      .insert(users)
      .values({ id: userId, email: email.toLowerCase(), name })
      .onConflictDoNothing({ target: users.id })
      .returning();
    dbUser = inserted ?? await db.query.users.findFirst({ where: eq(users.id, userId) });
  }

  const isAdmin = dbUser?.role === "admin";

  return { id: userId, name, image: user.imageUrl ?? null, isAdmin };
}

export async function requireAdmin(): Promise<Viewer> {
  const viewer = await getViewer();
  if (!viewer?.isAdmin) throw new Error("Not authorized");
  return viewer;
}
