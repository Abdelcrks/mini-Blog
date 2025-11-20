import { pgTable, serial, text, integer, pgEnum} from "drizzle-orm/pg-core";

export const posts = pgTable("posts", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  content: text("content").notNull().unique(),
});


export const comments = pgTable("comments", {
  id: serial("id").primaryKey(),
  post_id: integer("post_id")
    .notNull()
    .references(() => posts.id, { onDelete: "cascade" }),
  content: text("content").notNull(),
});

export const themesTable = pgTable("themes", {
  id: serial("id").primaryKey(),
  title: integer("title").notNull(),
  content: text("content").notNull(),
});

export const skillStatus = pgEnum('skill_status', ["undetermined", "not_acquired", "in_progress", "acquired"])

export const skillsTable = pgTable("skills", {
  id: serial("id").primaryKey(),
  description: text("description").notNull(),
  level: integer("level").notNull(),
  themeId: integer("theme_id").references(()=> themesTable.id, {onDelete: "set null"}),
  status: skillStatus("status").notNull().default("undetermined"),
});

