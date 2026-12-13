"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getViewer } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { comments, videos } from "@/lib/db/schema";

export type CommentState = { ok: boolean; error?: string; nonce?: number };

const schema = z.object({
  videoId: z.uuid(),
  parentId: z.uuid().optional(),
  kind: z.enum(["comment", "question"]),
  body: z.string().trim().min(1, "Write something first.").max(2000, "Keep it under 2000 characters."),
  path: z.string().startsWith("/learn/"),
});

export async function postComment(_prev: CommentState, formData: FormData): Promise<CommentState> {
  const viewer = await getViewer();
  if (!viewer) return { ok: false, error: "Please sign in to comment." };

  const parsed = schema.safeParse({
    videoId: formData.get("videoId"),
    parentId: formData.get("parentId") || undefined,
    kind: formData.get("kind") || "comment",
    body: formData.get("body"),
    path: formData.get("path"),
  });
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input." };

  const db = getDb();
  const { videoId, parentId, kind, body, path } = parsed.data;

  const video = await db.query.videos.findFirst({ where: eq(videos.id, videoId), columns: { id: true } });
  if (!video) return { ok: false, error: "Lesson not found." };

  if (parentId) {
    const parent = await db.query.comments.findFirst({
      where: and(eq(comments.id, parentId), eq(comments.videoId, videoId)),
      columns: { id: true, parentId: true },
    });
    if (!parent || parent.parentId) return { ok: false, error: "You can only reply to a top-level comment." };
  }

  await db.insert(comments).values({
    videoId,
    parentId: parentId ?? null,
    kind: parentId ? "comment" : kind,
    body,
    userId: viewer.id,
    authorName: viewer.name,
    authorImage: viewer.image,
    authorIsAdmin: viewer.isAdmin,
  });

  revalidatePath(path);
  return { ok: true, nonce: Date.now() };
}

export async function deleteComment(formData: FormData) {
  const viewer = await getViewer();
  if (!viewer) throw new Error("Not signed in");
  const id = z.uuid().parse(formData.get("id"));
  const path = z.string().startsWith("/learn/").parse(formData.get("path"));

  const db = getDb();
  const where = viewer.isAdmin
    ? eq(comments.id, id)
    : and(eq(comments.id, id), eq(comments.userId, viewer.id));
  await db.delete(comments).where(where);
  revalidatePath(path);
}
