"use client";

import { useState } from "react";
import type { UiMotionAction } from "@/lib/ui/schema";
import { MOTION_EASINGS, MOTION_DIRECTIONS } from "@/lib/ui/motion-engine";

type Props = {
  action: UiMotionAction;
  onChange: (action: UiMotionAction) => void;
  onPreview: () => void;
  onResetPreview: () => void;
  progress: number;
  setProgress: (value: number) => void;
  sourceValue: number;
};

export function MotionTimeline({ action, onChange, onPreview, onResetPreview, progress, setProgress, sourceValue }: Props) {
  const [selectedKeyframe, setSelectedKeyframe] = useState(0);
  const points = action.keyframes ?? [{ time: 0, value: sourceValue }, { time: 1, value: action.value }];
  const selected = points[Math.min(selectedKeyframe, points.length - 1)];
  const transparency = action.property !== "Rotation";
  const minimum = transparency ? 0 : -360;
  const maximum = transparency ? 1 : 360;
  const changeFrames = (frames: typeof points) => {
    const sorted = [...frames].sort((a, b) => a.time - b.time);
    onChange({ ...action, keyframes: sorted, value: sorted[sorted.length - 1].value });
  };
  return <section className="roforge-motion-timeline" aria-label="Timeline de animação">
    <div className="roforge-section-title">Timeline · keyframes</div>
    <div className="roforge-motion-timeline-track" role="group" aria-label="Quadros-chave">
      {points.map((point, index) => <button type="button" key={index} className={selectedKeyframe === index ? "active" : ""}
        style={{ left: point.time * 100 + "%" }} aria-label={"Keyframe " + (index + 1) + ", " + Math.round(point.time * 100) + "%"}
        onClick={() => setSelectedKeyframe(index)} title={Math.round(point.time * 100) + "%: " + point.value} />)}
    </div>
    <div className="roforge-composition-inline">
      <label>Tempo (0–1)<input type="number" min="0" max="1" step="0.05" disabled={selectedKeyframe === 0 || selectedKeyframe >= points.length - 1}
        value={selected.time} onChange={(event) => {
          const time = Number(event.target.value);
          const prev = points[selectedKeyframe - 1];
          const next = points[selectedKeyframe + 1];
          if (!Number.isFinite(time) || !prev || !next || time <= prev.time || time >= next.time) return;
          changeFrames(points.map((point, index) => index === selectedKeyframe ? { ...point, time } : point));
        }} /></label>
      <label>Valor<input type="number" step={transparency ? "0.05" : "1"} min={minimum} max={maximum}
        value={selected.value} onChange={(event) => {
          const value = Number(event.target.value);
          if (!Number.isFinite(value) || value < minimum || value > maximum) return;
          changeFrames(points.map((point, index) => index === selectedKeyframe ? { ...point, value } : point));
        }} /></label>
    </div>
    <div className="roforge-composition-inline">
      <button type="button" disabled={points.length >= 16} onClick={() => {
        const nextTime = points.findIndex((item, index) => index > 0 && item.time - points[index - 1].time > 0.01);
        if (nextTime < 1) return;
        const before = points[nextTime - 1], after = points[nextTime];
        changeFrames([...points, { time: (before.time + after.time) / 2, value: (before.value + after.value) / 2 }]);
        setSelectedKeyframe(nextTime);
      }}>+ Keyframe</button>
      <button type="button" disabled={selectedKeyframe === 0 || selectedKeyframe >= points.length - 1}
        onClick={() => { changeFrames(points.filter((_, index) => index !== selectedKeyframe)); setSelectedKeyframe(0); }}>Remover</button>
    </div>
    <label>Easing<select aria-label="Easing" value={action.easing ?? "Quad"} onChange={(event) => onChange({ ...action, easing: event.target.value as UiMotionAction["easing"] })}>
      {MOTION_EASINGS.map((option) => <option key={option} value={option}>{option}</option>)}
    </select></label>
    <label>Direção<select aria-label="Direção do easing" value={action.direction ?? "Out"} onChange={(event) => onChange({ ...action, direction: event.target.value as UiMotionAction["direction"] })}>
      {MOTION_DIRECTIONS.map((option) => <option key={option} value={option}>{option}</option>)}
    </select></label>
    <label>Atraso (s)<input type="number" min="0" max="30" step="0.05" value={action.delay ?? 0} onChange={(event) =>
      onChange({ ...action, delay: Number(event.target.value) })} /></label>
    <label>Prévia · {Math.round(progress * 100)}%<input aria-label="Posição da prévia" type="range" min="0" max="1" step="0.01" value={progress}
      onChange={(event) => setProgress(Number(event.target.value))} /></label>
    <div className="roforge-composition-inline">
      <button type="button" onClick={onPreview}>Reproduzir prévia</button>
      <button type="button" onClick={onResetPreview}>Limpar prévia</button>
    </div>
    <p className="roforge-inspector-description">Os valores da prévia não modificam o documento. A exportação cria os tweens sequenciais no Roblox Studio.</p>
  </section>;
}
