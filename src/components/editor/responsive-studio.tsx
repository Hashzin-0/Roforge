"use client";

import { useState } from "react";
import { UiDocumentSchema, type UiDocument, type UiNode, type UiResponsiveRule } from "@/lib/ui/schema";
import { DEVICE_PRESETS, supportedResponsiveProperty } from "@/lib/ui/responsive-engine";

type Props = {
  document: UiDocument;
  selected: UiNode | undefined;
  preset: string;
  onPreset: (preset: string) => void;
  onCommit: (doc: UiDocument) => void;
};

export function ResponsiveStudio({ document, selected, preset, onPreset, onCommit }: Props) {
  const [minWidth, setMinWidth] = useState(0);
  const [maxWidth, setMaxWidth] = useState(600);
  const [orientation, setOrientation] = useState<UiResponsiveRule["orientation"]>("any");
  const [feedback, setFeedback] = useState("");
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [ruleProperty, setRuleProperty] = useState<"Position" | "Size" | "AnchorPoint" | "Visible">("Size");
  const [visible, setVisible] = useState(true);
  const selectedRules = (document.responsive ?? []).map((rule, index) => ({ rule, index }))
    .filter(({ rule }) => rule.nodeId === selected?.id);
  const save = () => {
    if (!selected || selected.className === "ScreenGui") { setFeedback("Selecione um elemento visual."); return; }
    if (!supportedResponsiveProperty(selected.className, ruleProperty)) { setFeedback("Propriedade incompatível com esse elemento."); return; }
    const original = selected.properties[ruleProperty];
    const properties: UiResponsiveRule["properties"] = ruleProperty === "Visible"
      ? { Visible: visible }
      : original && typeof original === "object" && (original.type === "UDim2" || original.type === "Vector2")
        ? { [ruleProperty]: original }
        : {};
    const rule: UiResponsiveRule = { nodeId: selected.id, minWidth, maxWidth, orientation, properties };
    const rules = document.responsive ?? [];
    const next = { ...document, responsive: editIndex !== null ? rules.map((item, index) => index === editIndex ? rule : item) : [...rules, rule] };
    const parsed = UiDocumentSchema.safeParse(next);
    if (!parsed.success) { setFeedback(parsed.error.issues[0]?.message ?? "Regra inválida."); return; }
    onCommit(parsed.data); setFeedback("Regra salva."); setEditIndex(null);
  };
  return <div className="roforge-motion-panel">
    <div className="roforge-panel-heading">Responsive Studio <span>{document.responsive?.length ?? 0}</span></div>
    <p className="roforge-inspector-description">Prévia de resoluções. Breakpoints por largura e orientação alteram propriedades da hierarquia Roblox exportada.</p>
    <label>Dispositivo de prévia<select aria-label="Dispositivo de prévia" value={preset} onChange={(event) => onPreset(event.target.value)}>
      {DEVICE_PRESETS.map((device) => <option key={device.id} value={device.id}>{device.label}</option>)}
    </select></label>
    <label>Largura mínima (px)<input type="number" min="0" max="8192" value={minWidth} onChange={(event) => setMinWidth(Number(event.target.value))} /></label>
    <label>Largura máxima (px)<input type="number" min="1" max="8192" value={maxWidth} onChange={(event) => setMaxWidth(Number(event.target.value))} /></label>
    <label>Orientação<select value={orientation} onChange={(event) => setOrientation(event.target.value as UiResponsiveRule["orientation"])}>
      <option value="any">Qualquer</option><option value="portrait">Retrato</option><option value="landscape">Paisagem</option>
    </select></label>
    <label>Propriedade<select value={ruleProperty} onChange={(event) => setRuleProperty(event.target.value as typeof ruleProperty)}>
      {(["Size", "Position", "AnchorPoint", "Visible"] as const).map((property) => <option key={property} value={property}>{property}</option>)}
    </select></label>
    {ruleProperty === "Visible" ? <label><input type="checkbox" checked={visible} onChange={(event) => setVisible(event.target.checked)} /> Visível</label>
      : <p className="roforge-inspector-description">Captura o valor atual da propriedade selecionada no Inspector. Para valores personalizados, edite a propriedade antes de salvar a regra.</p>}
    {feedback ? <p role="status" className="roforge-inspector-description">{feedback}</p> : null}
    <button type="button" className="roforge-image-import" onClick={save}>Salvar breakpoint</button>
    {selectedRules.map(({ rule, index }) => <div className="roforge-motion-action" key={index}>
      <strong>{rule.minWidth}–{rule.maxWidth}px · {rule.orientation}</strong>
      <small>{Object.entries(rule.properties).map(([name]) => name).join(", ")}</small>
      <div>
        <button type="button" onClick={() => {
          setMinWidth(rule.minWidth); setMaxWidth(rule.maxWidth); setOrientation(rule.orientation);
          const property = Object.keys(rule.properties)[0] as typeof ruleProperty;
          setRuleProperty(property); setVisible(rule.properties.Visible ?? true); setEditIndex(index);
        }}>Editar</button>
        <button type="button" onClick={() => { onCommit({ ...document, responsive: document.responsive?.filter((_, i) => i !== index) }); setEditIndex(null); }}>Remover</button>
      </div>
    </div>)}
  </div>;
}

