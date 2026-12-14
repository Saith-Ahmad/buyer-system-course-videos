"use server";

import { eq, max } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { cloudinary, uploadFolder } from "@/lib/cloudinary";
import { getDb } from "@/lib/db";
import { accentEnum, modules, videos } from "@/lib/db/schema";
import { slugify } from "@/lib/utils";

export type FormState = { ok: boolean; error?: string };

function revalidateAll() {
  revalidatePath("/", "layout");
}

function isUniqueViolation(e: unknown) {
  const err = e as { code?: string; cause?: { code?: string } };
  return err?.code === "23505" || err?.cause?.code === "23505";
}

/* ---------------- Modules ---------------- */

const moduleSchema = z.object({
  title: z.string().trim().min(2, "Title is too short.").max(120),
  eyebrow: z.string().trim().max(60).default(""),
  description: z.string().trim().max(600).default(""),
  accent: z.enum(accentEnum.enumValues),
  position: z.coerce.number().int().min(0).max(999),
});

function readModule(formData: FormData) {
  return moduleSchema.safeParse({
    title: formData.get("title"),
    eyebrow: formData.get("eyebrow") ?? "",
    description: formData.get("description") ?? "",
    accent: formData.get("accent"),
    position: formData.get("position") || 0,
  });
}

export async function createModule(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = readModule(formData);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message };

  try {
    await getDb()
      .insert(modules)
      .values({ ...parsed.data, slug: slugify(parsed.data.title) });
  } catch (e) {
    if (isUniqueViolation(e)) return { ok: false, error: "A module with this title already exists." };
    throw e;
  }
  revalidateAll();
  return { ok: true };
}

export async function updateModule(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const id = z.uuid().parse(formData.get("id"));
  const parsed = readModule(formData);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message };

  try {
    await getDb()
      .update(modules)
      .set({ ...parsed.data, slug: slugify(parsed.data.title) })
      .where(eq(modules.id, id));
  } catch (e) {
    if (isUniqueViolation(e)) return { ok: false, error: "A module with this title already exists." };
    throw e;
  }
  revalidateAll();
  redirect("/admin");
}

export async function deleteModule(formData: FormData) {
  await requireAdmin();
  const id = z.uuid().parse(formData.get("id"));
  const db = getDb();
  const lessons = await db.query.videos.findMany({
    where: eq(videos.moduleId, id),
    columns: { publicId: true },
  });
  await db.delete(modules).where(eq(modules.id, id));
  await Promise.allSettled(
    lessons.map((v) =>
      cloudinary.uploader.destroy(v.publicId, { resource_type: "video", invalidate: true }),
    ),
  );
  revalidateAll();
}

/* ---------------- Uploads ---------------- */

/** Signs a direct browser-to-Cloudinary upload. The API secret never leaves the server. */
export async function getUploadSignature() {
  await requireAdmin();
  const timestamp = Math.round(Date.now() / 1000);
  const params = { folder: uploadFolder, timestamp };
  const signature = cloudinary.utils.api_sign_request(params, process.env.CLOUDINARY_API_SECRET!);
  return {
    ...params,
    signature,
    apiKey: process.env.CLOUDINARY_API_KEY!,
    cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME!,
  };
}

/* ---------------- Videos ---------------- */

const videoSchema = z.object({
  moduleId: z.uuid("Choose a module."),
  title: z.string().trim().min(2, "Title is too short.").max(160),
  description: z.string().trim().max(5000).default(""),
  published: z.boolean(),
});

export async function createVideo(input: {
  moduleId: string;
  title: string;
  description: string;
  published: boolean;
  publicId: string;
}): Promise<FormState> {
  await requireAdmin();
  const parsed = videoSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message };
  const publicId = z.string().startsWith(`${uploadFolder}/`).parse(input.publicId);

  // Trust Cloudinary, not the browser, for the asset metadata.
  const asset = await cloudinary.api.resource(publicId, { resource_type: "video", media_metadata: true });

  const db = getDb();
  const [last] = await db
    .select({ position: max(videos.position) })
    .from(videos)
    .where(eq(videos.moduleId, parsed.data.moduleId));
  const next = (last?.position ?? -1) + 1;

  const base = slugify(parsed.data.title) || "lesson";
  let slug = base;
  for (let i = 2; ; i++) {
    const clash = await db.query.videos.findFirst({
      where: (v, { and, eq }) => and(eq(v.moduleId, parsed.data.moduleId), eq(v.slug, slug)),
      columns: { id: true },
    });
    if (!clash) break;
    slug = `${base}-${i}`;
  }

  await db.insert(videos).values({
    ...parsed.data,
    slug,
    publicId: asset.public_id,
    version: asset.version,
    format: asset.format,
    durationSec: Math.round(Number(asset.duration ?? 0)),
    bytes: asset.bytes ?? 0,
    position: next,
  });

  revalidateAll();
  return { ok: true };
}

export async function updateVideo(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const id = z.uuid().parse(formData.get("id"));
  const parsed = videoSchema
    .extend({ position: z.coerce.number().int().min(0).max(9999) })
    .safeParse({
      moduleId: formData.get("moduleId"),
      title: formData.get("title"),
      description: formData.get("description") ?? "",
      published: formData.get("published") === "on",
      position: formData.get("position") || 0,
    });
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message };

  try {
    await getDb()
      .update(videos)
      .set({ ...parsed.data, slug: slugify(parsed.data.title) || "lesson" })
      .where(eq(videos.id, id));
  } catch (e) {
    if (isUniqueViolation(e)) return { ok: false, error: "This module already has a lesson with that title." };
    throw e;
  }
  revalidateAll();
  redirect("/admin");
}

export async function deleteVideo(formData: FormData) {
  await requireAdmin();
  const id = z.uuid().parse(formData.get("id"));
  const db = getDb();
  const [row] = await db.delete(videos).where(eq(videos.id, id)).returning({ publicId: videos.publicId });
  if (row) {
    await cloudinary.uploader
      .destroy(row.publicId, { resource_type: "video", invalidate: true })
      .catch(() => undefined);
  }
  revalidateAll();
}

export async function togglePublished(formData: FormData) {
  await requireAdmin();
  const id = z.uuid().parse(formData.get("id"));
  const value = formData.get("published") === "true";
  await getDb().update(videos).set({ published: value }).where(eq(videos.id, id));
  revalidateAll();
}
