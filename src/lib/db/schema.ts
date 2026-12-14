import { relations } from "drizzle-orm";
import {
  type AnyPgColumn,
  boolean,
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

export const userRoleEnum = pgEnum("user_role", ["member", "admin"]);

export const users = pgTable("users", {
  id: text("id").primaryKey(), // Clerk user ID
  email: text("email").notNull(),
  name: text("name").notNull().default(""),
  role: userRoleEnum("role").notNull().default("member"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [
  uniqueIndex("users_email_idx").on(t.email),
]);

export type User = typeof users.$inferSelect;
export type UserRole = (typeof userRoleEnum.enumValues)[number];

export const accentEnum = pgEnum("accent", [
  "blue",
  "violet",
  "green",
  "amber",
  "teal",
  "slate",
  "red",
]);

export const commentKindEnum = pgEnum("comment_kind", ["comment", "question"]);

export const modules = pgTable("modules", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  eyebrow: text("eyebrow").notNull().default(""),
  description: text("description").notNull().default(""),
  accent: accentEnum("accent").notNull().default("blue"),
  position: integer("position").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const videos = pgTable(
  "videos",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    moduleId: uuid("module_id")
      .notNull()
      .references(() => modules.id, { onDelete: "cascade" }),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    description: text("description").notNull().default(""),
    publicId: text("public_id").notNull(),
    version: integer("version").notNull(),
    format: text("format").notNull(),
    durationSec: integer("duration_sec").notNull().default(0),
    bytes: integer("bytes").notNull().default(0),
    position: integer("position").notNull().default(0),
    published: boolean("published").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("videos_module_slug_idx").on(t.moduleId, t.slug),
    index("videos_module_position_idx").on(t.moduleId, t.position),
  ],
);

export const comments = pgTable(
  "comments",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    videoId: uuid("video_id")
      .notNull()
      .references(() => videos.id, { onDelete: "cascade" }),
    parentId: uuid("parent_id").references((): AnyPgColumn => comments.id, {
      onDelete: "cascade",
    }),
    userId: text("user_id").notNull(),
    authorName: text("author_name").notNull(),
    authorImage: text("author_image"),
    authorIsAdmin: boolean("author_is_admin").notNull().default(false),
    kind: commentKindEnum("kind").notNull().default("comment"),
    body: text("body").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("comments_video_idx").on(t.videoId, t.createdAt)],
);

export const usersRelations = relations(users, () => ({}));

export const modulesRelations = relations(modules, ({ many }) => ({
  videos: many(videos),
}));

export const videosRelations = relations(videos, ({ one, many }) => ({
  module: one(modules, { fields: [videos.moduleId], references: [modules.id] }),
  comments: many(comments),
}));

export const commentsRelations = relations(comments, ({ one }) => ({
  video: one(videos, { fields: [comments.videoId], references: [videos.id] }),
}));

export type Module = typeof modules.$inferSelect;
export type Video = typeof videos.$inferSelect;
export type Comment = typeof comments.$inferSelect;
export type Accent = (typeof accentEnum.enumValues)[number];
