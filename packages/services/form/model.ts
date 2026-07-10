// packages/services/form/model.ts

import { z } from "zod";

// export const createFormInput = z.object({
//   creatorId: z.string().describe("uuid of the form creator"),

//   title: z.string().min(1).max(255).describe("title of the form"),

//   description: z.string().optional().nullable().describe("description of the form"),

//   visibility: z.enum(["public", "unlisted"]).default("unlisted").describe("visibility of the form"),

//   status: z
//     .enum(["draft", "published", "unpublished", "archived", "deleted"])
//     .default("draft")
//     .describe("status of the form"),
// });

// export type CreateFormInputType = z.infer<typeof createFormInput>;

// export const listFormsByUserIdInput = z.object({
//   creatorId: z.string().describe("uuid of the form creator"),
// });

// export type ListFormsByUserIdInputType = z.infer<typeof listFormsByUserIdInput>;

export const createFormClientInput = z.object({
  title: z.string().min(1).max(255).describe("title of the form"),
  description: z
    .string()
    .optional()
    .nullable()
    .describe("description of the form"),
  visibility: z
    .enum(["public", "unlisted"])
    .default("unlisted")
    .describe("visibility of the form"),
  status: z
    .enum(["draft", "published", "unpublished", "archived", "deleted"])
    .default("draft")
    .describe("status of the form"),
});

export type CreateFormClientInputType = z.infer<typeof createFormClientInput>;

export const createFormServiceInput = createFormClientInput.extend({
  creatorId: z
    .string()
    .describe("uuid of the form creator extracted from session context"),
});

export type CreateFormServiceInputType = z.infer<typeof createFormServiceInput>;

export const listFormsServiceInput = z.object({
  creatorId: z
    .string()
    .describe("uuid of the form creator extracted from session context"),
});

export type ListFormsServiceInputType = z.infer<typeof listFormsServiceInput>;

export const getMyDashboardFormsInput = z.object({
  limit: z.number().min(1).max(100).default(50).optional(),
});
