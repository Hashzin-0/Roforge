import type { RobotAgentState } from "./RobotHeadAvatar";
import type { VoiceState } from "@/lib/voice/live-config";

// The original Obra-Engep avatar sleeps when closed, and thinks while connecting.
const expressions = {
  idle: "sleeping",
  connecting: "thinking",
  listening: "listening",
  thinking: "thinking",
  speaking: "speaking",
  error: "error",
} as const satisfies Record<VoiceState, RobotAgentState>;

export function robotAvatarState(status: VoiceState, muted = false): RobotAgentState {
  // Muting only affects microphone capture, not the model's speech or work.
  return muted && status === "listening" ? "idle" : expressions[status];
}
