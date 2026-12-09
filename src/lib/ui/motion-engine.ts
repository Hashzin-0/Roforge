import type { UiDocument, UiMotionAction, UiNode } from "./schema";

export const MOTION_PROPERTIES = ["BackgroundTransparency", "ImageTransparency", "TextTransparency", "Rotation"] as const;
export const MOTION_EASINGS = ["Linear", "Sine", "Quad", "Cubic", "Quart", "Quint", "Back", "Bounce", "Elastic"] as const;
export const MOTION_DIRECTIONS = ["In", "Out", "InOut"] as const;
export const MOTION_TRIGGERS = ["Activated", "MouseEnter", "MouseLeave"] as const;

export type MotionProperty = (typeof MOTION_PROPERTIES)[number];
export type MotionKeyframe = { time: number; value: number };
export type MotionSequence = { keyframes: MotionKeyframe[]; duration: number; easing: (typeof MOTION_EASINGS)[number]; direction: (typeof MOTION_DIRECTIONS)[number] };

export function keyframesForAction(action: UiMotionAction, sourceValue: number): MotionKeyframe[] {
  return action.keyframes ?? [{ time: 0, value: sourceValue }, { time: 1, value: action.value }];
}

function easeIn(style: MotionSequence["easing"], x: number): number {
  if (style === "Linear") return x;
  if (style === "Sine") return 1 - Math.cos(x * Math.PI / 2);
  if (style === "Quad") return x * x;
  if (style === "Cubic") return x ** 3;
  if (style === "Quart") return x ** 4;
  if (style === "Quint") return x ** 5;
  if (style === "Back") return 2.70158 * x ** 3 - 1.70158 * x * x;
  if (style === "Bounce") {
    const bounceOut = (value: number): number => {
      if (value < 1 / 2.75) return 7.5625 * value * value;
      if (value < 2 / 2.75) return 7.5625 * (value -= 1.5 / 2.75) * value + 0.75;
      if (value < 2.5 / 2.75) return 7.5625 * (value -= 2.25 / 2.75) * value + 0.9375;
      return 7.5625 * (value -= 2.625 / 2.75) * value + 0.984375;
    };
    return 1 - bounceOut(1 - x);
  }
  return x === 0 ? 0 : x === 1 ? 1 : -(2 ** (10 * x - 10)) * Math.sin((x * 10 - 10.75) * (2 * Math.PI) / 3);
}

function eased(style: MotionSequence["easing"], direction: MotionSequence["direction"], t: number): number {
  const x = Math.min(1, Math.max(0, t));
  if (direction === "In") return easeIn(style, x);
  if (direction === "Out") return 1 - easeIn(style, 1 - x);
  return x < 0.5 ? easeIn(style, x * 2) / 2 : 1 - easeIn(style, (1 - x) * 2) / 2;
}

export function valueAtTime(action: UiMotionAction, progress: number, sourceValue: number): number {
  const points = keyframesForAction(action, sourceValue);
  const p = Math.max(0, Math.min(1, progress));
  if (p <= points[0].time) return points[0].value;
  for (let index = 1; index < points.length; index++) {
    const end = points[index];
    if (p <= end.time) {
      const start = points[index - 1];
      const span = end.time - start.time;
      const position = span > 0 ? (p - start.time) / span : 1;
      return start.value + (end.value - start.value) * eased(action.easing ?? "Quad", action.direction ?? "Out", position);
    }
  }
  return points[points.length - 1].value;
}

export function motionPreviewOverrides(document: UiDocument, progress: number, actionIndex: number): Map<string, Partial<Record<MotionProperty, number>>> {
  const result = new Map<string, Partial<Record<MotionProperty, number>>>();
  const action = document.motion?.[actionIndex];
  if (!action) return result;
  const node = findPreviewNode(document.root, action.nodeId);
  if (!node) return result;
  const raw = node.properties[action.property];
  const from = typeof raw === "number" ? raw : 0;
  result.set(action.nodeId, { [action.property]: valueAtTime(action, progress, from) });
  return result;
}
function findPreviewNode(node: UiNode, id: string): UiNode | undefined {
  return node.id === id ? node : node.children.map((child) => findPreviewNode(child, id)).find(Boolean);
}
