import { z } from "zod";

export const createFormInputModel = z.object({
  creatorId: z.string().describe("uuid of the form creator"),

  title: z.string().min(1).max(255).describe("title of the form"),

  description: z.string().optional().nullable().describe("description of the form"),

  visibility: z.enum(["public", "unlisted"]).default("unlisted").describe("visibility of the form"),

  status: z
    .enum(["draft", "published", "unpublished", "archived", "deleted"])
    .default("draft")
    .describe("status of the form"),
});

export const createFormOutputModel = z.object({
  id: z.string().describe("ID of the created form"),
});

export const listFormsByUserIdInputModel = z.object({
  // creatorId: z.string().describe("uuid of the form creator"),
  limit: z.number().min(1).max(100).default(50).optional(),
});

export const listFormsByUserIdOutputModel = z.array(
  z.object({
    id: z.string(),
    creatorId: z.string(),
    title: z.string(),
    description: z.string().nullable(),
    visibility: z.enum(["public", "unlisted"]),
    status: z.enum(["draft", "published", "unpublished", "archived", "deleted"]),
    createdAt: z.date(),
    updatedAt: z.date(),
  }),
);

// ==========================================================================

export const createFormClientInputModel = z.object({
  title: z.string().min(1).max(255).describe("title of the form"),
  description: z.string().optional().nullable().describe("description of the form"),
  visibility: z.enum(["public", "unlisted"]).default("unlisted").describe("visibility of the form"),
  status: z
    .enum(["draft", "published", "unpublished", "archived", "deleted"])
    .default("draft")
    .describe("status of the form"),
});

export const getMyDashboardFormsInputModel = z
  .object({
    limit: z.number().min(1).max(100).default(50).optional(),
  })
  .optional();

export const getMyDashboardFormsOutputModel = z.array(
  z.object({
    id: z.string(),
    title: z.string(),
    description: z.string().nullable(),
    visibility: z.enum(["public", "unlisted"]),
    status: z.enum(["draft", "published", "unpublished", "archived", "deleted"]),
    createdAt: z.date(),
    updatedAt: z.date(),
  }),
);
