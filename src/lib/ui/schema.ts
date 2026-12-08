import { z } from "zod";

export type UiNode = {
  id: string;
  className: string;
  name: string;
  properties: Record<string, string | number | boolean>;
  children: UiNode[];
};

type UiNodeInput = {
  id: string;
  className: string;
  name: string;
  properties?: UiNode["properties"];
  children?: UiNodeInput[];
};

const primitiveValue = z.union([z.string(), z.number(), z.boolean()]);

export const UiNodeSchema: z.ZodType<UiNode, z.ZodTypeDef, UiNodeInput> = z.lazy(() => z.object({
  id: z.string().min(1).max(100),
  className: z.string().min(1).max(80),
  name: z.string().min(1).max(100),
  properties: z.record(z.string(), primitiveValue).default({}),
  children: z.array(UiNodeSchema).max(250).default([])
}).strict());

export const UiDocumentSchema = z.object({
  schemaVersion: z.literal("1.0"),
  name: z.string().min(1).max(100),
  root: UiNodeSchema
}).strict().superRefine((document, context) => {
  const seen = new Set<string>();
  const visit = (node: UiNode, path: (string | number)[]) => {
    if (seen.has(node.id)) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: [...path, "id"],
        message: `Identificador duplicado: ${node.id}`
      });
    }
    seen.add(node.id);
    node.children.forEach((child, index) => visit(child, [...path, "children", index]));
  };
  visit(document.root, ["root"]);
});

export type UiDocument = z.infer<typeof UiDocumentSchema>;
