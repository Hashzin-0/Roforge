import { describe, expect, it } from "vitest";
import { createDoomStudioDesign, DOOM_UI_REFERENCE } from "./studio-doom-design";
import { prepareStudioBuild } from "@/lib/studio/protocol";

describe("Doom Studio designs", () => {
  it.each(["2d", "3d"] as const)("creates a valid %s document from the curated recipe", async dimension => {
    const { document, reference } = await createDoomStudioDesign(dimension);
    expect(reference.path).toBe(DOOM_UI_REFERENCE);
    expect(document.root.children[0].children.length).toBeGreaterThan(8);
    expect(Boolean(document.spatial3d)).toBe(dimension === "3d");
    const payload = prepareStudioBuild({ documentId: "00000000-0000-4000-8000-000000000001", document });
    expect(payload.document.root.children.length).toBe(1);
  });
});
