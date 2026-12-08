import { z } from "zod";

const primitiveValue = z.union([z.string(), z.number(), z.boolean()]);

export const UiNodeSchema: z.ZodType<{
  id: string;
  className: string;
  name: string;
  properties: Record<string, string | number | boolean>;
  children: UiNode[];
}> = z.lazy(() => z.object({
  id: z.string().min(1).max(100),
  className: z.string().min(1).max(80),
  name: z.string().min(1).max(100),
  properties: z.record(z.string(), primitiveValue).default({}),
  children: z.array(UiNodeSchema).max(250).default([])
}).strict());

export type UiNode = {
  id: string;
  className: string;
  name: string;
  properties: Record<string, string | number | boolean>;
  children: UiNode[];
};

export const UiDocumentSchema = z.object({
  schemaVersion: z.literal("1.0"),
  name: z.string().min(1).max(100),
  root: UiNodeSchema
}).strict();

export type UiDocument = z.infer<typeof UiDocumentSchema>;
