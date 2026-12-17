"use client";

import { RobotHead as RobotHeadCanvas, type RobotHeadState } from "robot-heads";
import type { VoiceState } from "@/lib/voice/live-config";

const stateMap: Record<VoiceState, RobotHeadState> = {
  idle: "sleeping",
  connecting: "thinking",
  listening: "listening",
  thinking: "thinking",
  speaking: "speaking",
  error: "error"
};

export function RobotHead({state,size=116}:{state:VoiceState;size?:number}) {
  return <RobotHeadCanvas
    shape="rectangle"
    state={stateMap[state]}
    size={size}
    color="#8da6b7"
    trimColor="#d3dfdf"
    screenColor="#dceee9"
    speed={1}
    interactive={false}
    floorShadow={false}
    aria-label={"Robô Roforge: "+state}
  />;
}
