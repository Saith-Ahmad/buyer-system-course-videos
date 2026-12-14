import "server-only";
import { and, asc, count, eq, sql, sum } from "drizzle-orm";
import { getDb } from "./db";
import { comments, modules, videos } from "./db/schema";

export async function listModulesWithStats(opts: { includeDrafts?: boolean } = {}) {
  const db = getDb();
  const videoFilter = opts.includeDrafts
    ? eq(videos.moduleId, modules.id)
    : and(eq(videos.moduleId, modules.id), eq(videos.published, true));

  return db
    .select({
      id: modules.id,
      slug: modules.slug,
      title: modules.title,
      eyebrow: modules.eyebrow,
      description: modules.description,
      accent: modules.accent,
      position: modules.position,
      videoCount: count(videos.id),
      totalSec: sql<number>`coalesce(${sum(videos.durationSec)}, 0)::int`,
    })
    .from(modules)
    .leftJoin(videos, videoFilter)
    .groupBy(modules.id)
    .orderBy(asc(modules.position), asc(modules.createdAt));
}

export async function getModuleBySlug(slug: string, opts: { includeDrafts?: boolean } = {}) {
  const db = getDb();
  return db.query.modules.findFirst({
    where: eq(modules.slug, slug),
    with: {
      videos: {
        where: opts.includeDrafts ? undefined : eq(videos.published, true),
        orderBy: [asc(videos.position), asc(videos.createdAt)],
      },
    },
  });
}

export async function listVideoComments(videoId: string) {
  const db = getDb();
  return db
    .select()
    .from(comments)
    .where(eq(comments.videoId, videoId))
    .orderBy(asc(comments.createdAt));
}

export async function listAllVideos() {
  const db = getDb();
  return db.query.videos.findMany({
    orderBy: [asc(videos.position), asc(videos.createdAt)],
    with: { module: { columns: { title: true, slug: true, accent: true } } },
  });
}

export async function getVideoById(id: string) {
  const db = getDb();
  return db.query.videos.findFirst({ where: eq(videos.id, id) });
}

export async function getModuleById(id: string) {
  const db = getDb();
  return db.query.modules.findFirst({ where: eq(modules.id, id) });
}

export async function countComments() {
  const db = getDb();
  const [row] = await db.select({ n: count() }).from(comments);
  return row?.n ?? 0;
}

export async function listModulesWithVideos(opts: { maxVideos?: number } = {}) {
  const db = getDb();
  const mods = await db.query.modules.findMany({
    orderBy: [asc(modules.position), asc(modules.createdAt)],
    with: {
      videos: {
        where: eq(videos.published, true),
        orderBy: [asc(videos.position), asc(videos.createdAt)],
      },
    },
  });
  const limit = opts.maxVideos ?? 5;
  return mods.map((m) => ({
    ...m,
    videoCount: m.videos.length,
    totalSec: m.videos.reduce((n, v) => n + v.durationSec, 0),
    videos: m.videos.slice(0, limit),
  }));
}

export async function getFirstVideo() {
  const db = getDb();
  return db.query.videos.findFirst({
    where: eq(videos.published, true),
    orderBy: [asc(videos.position), asc(videos.createdAt)],
    with: { module: { columns: { title: true, slug: true, accent: true, eyebrow: true, position: true } } },
  });
}
