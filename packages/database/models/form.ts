import {
  pgTable,
  uuid,
  varchar,
  timestamp,
  boolean,
  text,
  integer,
  jsonb,
  pgEnum,
} from "drizzle-orm/pg-core";

import { usersTable } from "./user.js";

// ======================================================
// ENUMS
// ======================================================

export const formStatusEnum = pgEnum("form_status", [
  "draft",
  "published",
  "unpublished",
  "archived",
  "deleted",
]);

export const formVisibilityEnum = pgEnum("form_visibility", ["public", "unlisted"]);

// ======================================================
// FORMS
// ======================================================

export const formsTable = pgTable("forms", {
  id: uuid("id").primaryKey().defaultRandom(),

  creatorId: uuid("creator_id")
    .notNull()
    .references(() => usersTable.id),

  // --------------------------------------------------
  // BASIC INFO
  // --------------------------------------------------
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  slug: varchar("slug", { length: 255 }).unique(),
  coverImageUrl: text("cover_image_url"),

  // --------------------------------------------------
  // DISCOVERY & LIFECYCLE
  // --------------------------------------------------
  visibility: formVisibilityEnum("visibility").notNull().default("unlisted"),
  status: formStatusEnum("status").notNull().default("draft"),

  // --------------------------------------------------
  // RUNTIME DOCUMENTS
  // --------------------------------------------------
  // This JSONB column holds:
  // (fields, form-level settings, theme selection, and version)
  schemaJson: jsonb("schema_json").notNull(), 

  // --------------------------------------------------
  // ACCESS & SECURITY
  // --------------------------------------------------
  publicShareToken: varchar("public_share_token", { length: 255 }).unique(),

  // --------------------------------------------------
  // RESPONSE CONTROL (Fast Edge Checks)
  // --------------------------------------------------
  acceptsResponses: boolean("accepts_responses").notNull().default(true),
  maxResponseLimit: integer("max_response_limit"),
  responseCount: integer("response_count").notNull().default(0),
  expiresAt: timestamp("expires_at"),

  // --------------------------------------------------
  // LIFECYCLE TIMESTAMPS
  // --------------------------------------------------
  publishedAt: timestamp("published_at"),
  unpublishedAt: timestamp("unpublished_at"),
  archivedAt: timestamp("archived_at"),
  deletedAt: timestamp("deleted_at"),

  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at")
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

// export type SelectForm = typeof formsTable.$inferSelect;
// export type InsertForm = typeof formsTable.$inferInsert;
