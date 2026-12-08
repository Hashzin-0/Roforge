"use client";

import { useMemo, useState } from "react";
import { Box, Code2, Component, Layers3, Search, Sparkles } from "lucide-react";
import { components } from "@/lib/registry/components";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(components[1]?.className ?? "Frame");
  const [tab, setTab] = useState<"catalog" | "tree">("catalog");

  const filtered = useMemo(() => components.filter((item) =>
    item.className.toLowerCase().includes(query.toLowerCase()) ||
    item.description.toLowerCase().includes(query.toLowerCase())
  ), [query]);

  const active = components.find((item) => item.className === selected);

  return (
    <main className="min-h-screen">
      <header className="flex items-center justify-between border-b border-white/10 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-forge-500/15 p-2 text-forge-400"><Sparkles size={20} /></div>
          <div><div className="font-semibold tracking-wide">ROFORGE</div><div className="text-xs text-white/40">Roblox UI Forge</div></div>
        </div>
        <div className="text-xs text-white/40">OPEN SOURCE · EARLY BUILD</div>
      </header>
      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div><p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-forge-400">Studio toolkit</p>
            <h1 className="text-3xl font-semibold">Construa interfaces Roblox com estrutura real.</h1>
            <p className="mt-2 max-w-2xl text-sm text-white/55">Explore componentes, organize a hierarquia e prepare documentos de UI para exportação em Luau.</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-white/50">Catálogo inicial · {components.length} classes</div>
        </div>
        <div className="grid min-h-[620px] gap-4 lg:grid-cols-[260px_minmax(0,1fr)_280px]">
          <aside className="rounded-xl border border-white/10 bg-forge-900 p-4">
            <div className="mb-4 flex items-center gap-2 text-sm font-medium"><Component size={16} /> Componentes</div>
            <label className="mb-3 flex items-center gap-2 rounded-lg border border-white/10 bg-black/20 px-3 py-2">
              <Search size={15} className="text-white/40" />
              <input aria-label="Buscar componentes" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar classe..." className="w-full bg-transparent text-sm outline-none placeholder:text-white/30" />
            </label>
            <div className="space-y-1">
              {filtered.map((item) => <button key={item.className} onClick={() => setSelected(item.className)} className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${selected === item.className ? "bg-forge-500/15 text-forge-400" : "text-white/65 hover:bg-white/5"}`}>
                <span className="font-mono">{item.className}</span><span className="mt-1 block text-[11px] text-white/35">{item.category}</span>
              </button>)}
              {filtered.length === 0 && <p className="px-3 py-4 text-xs text-white/35">Nenhum componente encontrado.</p>}
            </div>
          </aside>
          <section className="flex flex-col rounded-xl border border-white/10 bg-forge-900">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2 text-sm"><Layers3 size={16} /> Área de trabalho</div>
              <div className="flex gap-1 rounded-lg bg-black/20 p-1">
                <button onClick={() => setTab("catalog")} className={`rounded-md px-3 py-1 text-xs ${tab === "catalog" ? "bg-white/10 text-white" : "text-white/45"}`}>Preview</button>
                <button onClick={() => setTab("tree")} className={`rounded-md px-3 py-1 text-xs ${tab === "tree" ? "bg-white/10 text-white" : "text-white/45"}`}>Hierarquia</button>
              </div>
            </div>
            <div className="flex flex-1 items-center justify-center bg-[radial-gradient(#ffffff12_1px,transparent_1px)] [background-size:20px_20px] p-8">
              {tab === "catalog" ? <div className="w-full max-w-md rounded-2xl border border-forge-500/30 bg-[#20271d] p-5 shadow-2xl">
                <div className="mb-4 flex items-center justify-between"><span className="text-xs uppercase tracking-widest text-forge-400">ScreenGui / Preview</span><Box size={16} className="text-forge-400" /></div>
                <div className="rounded-xl border border-white/10 bg-black/20 p-5">
                  <div className="mb-3 text-lg font-semibold">Sua interface começa aqui</div>
                  <p className="mb-5 text-sm text-white/50">Selecione classes no catálogo para inspecionar suas propriedades.</p>
                  <button className="rounded-lg bg-forge-500 px-4 py-2 text-sm font-semibold text-forge-950">Ação de exemplo</button>
                </div>
              </div> : <div className="w-full max-w-md rounded-xl border border-white/10 bg-black/20 p-4 font-mono text-sm">
                <div className="mb-2 text-forge-400">ScreenGui</div><div className="ml-5 border-l border-white/10 pl-4 text-white/60">└── {selected}</div>
              </div>}
            </div>
            <div className="flex items-center justify-between border-t border-white/10 px-4 py-3 text-xs text-white/35"><span>Documento estruturado · schema 1.0</span><span className="flex items-center gap-1"><Code2 size={13} /> Exportação Luau via API</span></div>
          </section>
          <aside className="rounded-xl border border-white/10 bg-forge-900 p-4">
            <div className="mb-4 text-sm font-medium">Inspetor</div>
            {active ? <>
              <div className="mb-2 font-mono text-lg text-forge-400">{active.className}</div>
              <p className="mb-5 text-xs leading-5 text-white/50">{active.description}</p>
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-white/35">Propriedades catalogadas</div>
              <div className="space-y-2">{active.properties.map((property) => <div key={property.name} className="rounded-lg border border-white/5 bg-black/15 p-3">
                <div className="text-xs text-white/80">{property.name}</div><div className="mt-1 text-[11px] text-forge-400/80">{property.type}</div><div className="mt-1 text-[11px] text-white/35">{property.description}</div>
              </div>)}</div>
              <a href={active.sourceUrl} target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs text-forge-400 underline">Documentação oficial</a>
            </> : <p className="text-xs text-white/40">Selecione um componente.</p>}
          </aside>
        </div>
      </section>
      <footer className="border-t border-white/10 px-6 py-5 text-center text-xs text-white/30">Roforge · Ferramentas abertas para criadores Roblox</footer>
    </main>
  );
}
