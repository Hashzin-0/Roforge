import { describe, expect, it } from "vitest";
import { components, getComponentProperties } from "./components";

describe("Roblox component property inheritance", () => {
  it("exposes GuiObject properties on Frame", () => {
    const names = getComponentProperties("Frame").map((property) => property.name);
    expect(names).toContain("Position");
    expect(names).toContain("AnchorPoint");
    expect(names).toContain("ZIndex");
    expect(names).toContain("AutomaticSize");
  });

  it("composes GuiObject, GuiButton and text properties on TextButton", () => {
    const properties = getComponentProperties("TextButton");
    const names = properties.map((property) => property.name);
    expect(names).toContain("Visible");
    expect(names).toContain("AutoButtonColor");
    expect(names).toContain("Text");
    expect(names).toContain("TextColor3");
    expect(names.filter((name) => name === "Text")).toHaveLength(1);
    expect(components.find((component) => component.className === "TextButton")?.events).toContain("Activated");
  });

  it("composes image properties on ImageButton without duplicate names", () => {
    const names = getComponentProperties("ImageButton").map((property) => property.name);
    expect(names).toContain("Image");
    expect(names).toContain("ImageRectOffset");
    expect(names).toContain("ScaleType");
    expect(names).toContain("AutoButtonColor");
    expect(new Set(names).size).toBe(names.length);
  });

  it("registers CanvasGroup and native UI modifiers with documented properties", () => {
    expect(getComponentProperties("CanvasGroup").map((property) => property.name)).toContain("GroupTransparency");
    for (const className of ["UIShadow", "UIGradient", "UIPadding", "UIAspectRatioConstraint", "UISizeConstraint", "UITextSizeConstraint", "UIScale", "UIGridLayout", "UIPageLayout"]) {
      expect(components.some((component) => component.className === className)).toBe(true);
    }
    expect(getComponentProperties("UIShadow").map((property) => property.name)).toContain("BlurRadius");
    expect(getComponentProperties("UIGridLayout").map((property) => property.name)).toContain("FillDirection");
    expect(getComponentProperties("UIPageLayout").map((property) => property.name)).toContain("TweenTime");
  });

  it("returns an empty list for an unknown class", () => {
    expect(getComponentProperties("UnknownGuiClass")).toEqual([]);
  });
});
