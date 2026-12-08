import { z } from "zod";
import { components, getComponentProperties } from "@/lib/registry/components";
import { matchesRobloxPropertyType, RobloxPropertyValueSchema, type RobloxPropertyValue } from "./roblox-values";

const VectorCoordinateSchema = z.object({
  x: z.number().finite().min(0).max(1),
  y: z.number().finite().min(0).max(1)
}).strict();

const VectorPointSchema = VectorCoordinateSchema.extend({
  inHandle: VectorCoordinateSchema.optional(),
  outHandle: VectorCoordinateSchema.optional()
}).strict();

const VectorShapeSchema = z.object({
  kind: z.enum(["polygon", "freeform", "path"]),
  points: z.array(VectorPointSchema).min(2).max(512),
  fill: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  stroke: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  strokeWidth: z.number().finite().min(0).max(32),
  closed: z.boolean().optional()
}).strict().superRefine((shape, context) => {
  if (shape.closed !== false && shape.points.length < 3) {
    context.addIssue({ code: z.ZodIssueCode.custom, path: ["points"], message: "Uma forma fechada precisa de pelo menos três vértices." });
  }
});

export type VectorShape = z.infer<typeof VectorShapeSchema>;

export type UiNode = {
  id: string;
  className: string;
  name: string;
  properties: Record<string, RobloxPropertyValue>;
  children: UiNode[];
  editorData?: { vectorShape?: VectorShape };
};

type UiNodeInput = {
  id: string;
  className: string;
  name: string;
  properties?: Record<string, z.input<typeof RobloxPropertyValueSchema>>;
  children?: UiNodeInput[];
  editorData?: { vectorShape?: z.input<typeof VectorShapeSchema> };
};

export const UiNodeSchema: z.ZodType<UiNode, z.ZodTypeDef, UiNodeInput> = z.lazy(() => z.object({
  id: z.string().min(1).max(100),
  className: z.string().min(1).max(80),
  name: z.string().min(1).max(100),
  properties: z.record(z.string(), RobloxPropertyValueSchema).default({}),
  children: z.array(UiNodeSchema).max(250).default([]),
  editorData: z.object({ vectorShape: VectorShapeSchema.optional() }).strict().optional()
}).strict());

export const UiDocumentSchema = z.object({
  schemaVersion: z.literal("1.0"),
  name: z.string().min(1).max(100),
  root: UiNodeSchema
}).strict().superRefine((document, context) => {
  const seen = new Set<string>();
  const componentByClass = new Map(components.map((component) => [component.className.toLowerCase(), component]));

  const visit = (node: UiNode, path: (string | number)[]) => {
    if (seen.has(node.id)) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: [...path, "id"],
        message: "Identificador duplicado: " + node.id
      });
    }
    seen.add(node.id);

    const component = componentByClass.get(node.className.toLowerCase());
    if (component) {
      for (const [propertyName, value] of Object.entries(node.properties)) {
        const definition = getComponentProperties(component.className).find((property) => property.name === propertyName);
        if (definition && !matchesRobloxPropertyType(definition.type, value)) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            path: [...path, "properties", propertyName],
            message: "A propriedade " + propertyName + " da classe " + node.className + " exige o tipo " + definition.type + "."
          });
        }
      }
    }

    node.children.forEach((child, index) => visit(child, [...path, "children", index]));
  };

  visit(document.root, ["root"]);
});

export type UiDocument = z.infer<typeof UiDocumentSchema>;
