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
import { formsTable } from "./form.js";

export const formSubmissionStatusEnum = pgEnum("submission_status", [
  "accepted",
  "rejected",
  "spam",
  "blocked",
]);

export const formSubmissionsTable = pgTable("form_submissions", {
  id: uuid("id").primaryKey().defaultRandom(),
  formId: uuid("form_id")
    .notNull()
    .references(() => formsTable.id),

  submissionStatus: formSubmissionStatusEnum("submission_status").default("accepted"),

  // Optional: Extracted for fast querying based on settings
  respondentEmail: varchar("respondent_email", { length: 255 }),
  respondentPhone: varchar("respondent_phone", { length: 50 }),
  respondentName: varchar("respondent_name"),

  // The Raw Validated Payload
  answersJson: jsonb("answers_json").notNull(),

  // Security / Rate Limiting Meta
  ipAddress: varchar("ip_address", { length: 45 }),
  userAgent: text("user_agent"),

  submittedAt: timestamp("submitted_at").notNull().defaultNow(),
});
