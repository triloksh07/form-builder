import { z } from "zod";

// =====================================================
// 1. CORE ENUMS
// =====================================================
export const fieldTypeEnum = z.enum([
  "short_text",
  "long_text",
  "email",
  "number",
  "single_select",
  "multi_select",
]);

// =====================================================
// 2. BASE FIELD (Shared properties for all fields)
// =====================================================
const baseFieldSchema = z.object({
  id: z.string().describe("Unique ID for the field (e.g., fld_123)"),
  index: z.number().describe("Order of the field in the UI"),
  label: z.string().min(1, "Label is required"),
  description: z.string().optional(),
  placeholder: z.string().optional(),
  required: z.boolean().default(false),
  hidden: z.boolean().default(false),
});

// =====================================================
// 3. SPECIFIC FIELD SCHEMAS (The Variants)
// =====================================================

// Text & Email Fields
export const textFieldSchema = baseFieldSchema.extend({
  type: z.enum(["short_text", "long_text", "email"]),
  validation: z
    .object({
      minLength: z.number().optional(),
      maxLength: z.number().optional(),
    })
    .optional(),
});

// Number Field
export const numberFieldSchema = baseFieldSchema.extend({
  type: z.literal("number"),
  validation: z
    .object({
      min: z.number().optional(),
      max: z.number().optional(),
    })
    .optional(),
});

// Select Fields (Single & Multi)
export const selectOptionSchema = z.object({
  id: z.string(),
  label: z.string().min(1),
  value: z.string().min(1),
});

export const selectFieldSchema = baseFieldSchema.extend({
  type: z.enum(["single_select", "multi_select"]),
  options: z.array(selectOptionSchema).min(1, "At least one option is required"),
  validation: z
    .object({
      allowOther: z.boolean().default(false),
      minSelections: z.number().optional(), // Only strictly enforced if multi_select
      maxSelections: z.number().optional(),
    })
    .optional(),
});

// =====================================================
// 4. THE DISCRIMINATED UNION
// =====================================================
// This is the magic. Zod will look at the "type" key to know which schema to enforce.
export const fieldSchema = z.discriminatedUnion("type", [
  textFieldSchema,
  numberFieldSchema,
  selectFieldSchema,
]);

export type FieldSchemaType = z.infer<typeof fieldSchema>;

// =====================================================
// 5. THE MASTER DOCUMENT (schemaJson)
// =====================================================
export const formSchemaDocumentSchema = z.object({
  version: z.number().default(1),

  settings: z.object({
    showProgressBar: z.boolean().default(true),
    requireEmail: z.boolean().default(false),
    submissionMessage: z.string().default("Thank you for your response!"),
  }),

  fields: z.array(fieldSchema),
});

export type FormSchemaDocumentType = z.infer<typeof formSchemaDocumentSchema>;
