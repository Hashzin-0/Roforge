import { describe, expect, it } from "vitest";
import { robotAvatarState } from "./robot-avatar-state";

describe("Original Obra-Engep robot expressions", () => {
  it("uses the native sleeping, thinking, listening, speaking and error states", () => {
    expect(robotAvatarState("idle")).toBe("sleeping");
    expect(robotAvatarState("connecting")).toBe("thinking");
    expect(robotAvatarState("listening")).toBe("listening");
    expect(robotAvatarState("thinking")).toBe("thinking");
    expect(robotAvatarState("speaking")).toBe("speaking");
    expect(robotAvatarState("error")).toBe("error");
  });

  it("does not show listening when muted and preserves response animations", () => {
    expect(robotAvatarState("listening", true)).toBe("idle");
    expect(robotAvatarState("listening", false)).toBe("listening");
    expect(robotAvatarState("speaking", true)).toBe("speaking");
    expect(robotAvatarState("thinking", true)).toBe("thinking");
    expect(robotAvatarState("error", true)).toBe("error");
  });
});
