import "server-only";
import { auth, currentUser } from "@clerk/nextjs/server";

function adminEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export type Viewer = {
  id: string;
  name: string;
  image: string | null;
  isAdmin: boolean;
};

/** Returns the signed-in user, or null. Admin = verified email listed in ADMIN_EMAILS. */
export async function getViewer(): Promise<Viewer | null> {
  const { userId } = await auth();
  if (!userId) return null;
  const user = await currentUser();
  if (!user) return null;

  const allowed = adminEmails();
  const isAdmin = user.emailAddresses.some(
    (e) =>
      e.verification?.status === "verified" &&
      allowed.includes(e.emailAddress.toLowerCase()),
  );

  const name =
    [user.firstName, user.lastName].filter(Boolean).join(" ") ||
    user.username ||
    user.primaryEmailAddress?.emailAddress.split("@")[0] ||
    "Member";

  return { id: user.id, name, image: user.imageUrl ?? null, isAdmin };
}

export async function requireAdmin(): Promise<Viewer> {
  const viewer = await getViewer();
  if (!viewer?.isAdmin) throw new Error("Not authorized");
  return viewer;
}
