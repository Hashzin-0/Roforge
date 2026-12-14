import {SiteHero} from "@/components/site-hero";
import {Plug} from "lucide-react";
import {CatalogNav} from "@/components/catalog/catalog-nav";

export const metadata = {
  title: "Plugins — Catálogo Roforge",
  description: "Roforge Studio: Direct Build, Live Build e Multi Edit para Roblox Studio.",
};

export default function PluginPage() {
  return (
    <main className="site-shell">
      <SiteHero eyebrow={<>BIBLIOTECA / PLUGINS</>} title={<>Plugins</>}
        description={<>Integrações entre o Roforge e o Roblox Studio.</>} />
      <CatalogNav active="plugin" />
      <div className="catalog-empty catalog-empty-page">
        <Plug size={28} />
        <strong>Roforge Studio — em desenvolvimento</strong>
        <p>Plugin para Direct Build, Live Build e Multi Edit no Roblox Studio, com publicação e resolução de assets pela conta Roblox autorizada. Disponível como código-fonte; instalação local e servidor Roforge configurado são necessários. Ainda não publicado na Creator Store.</p>
        <p><a href="https://github.com/Hashzin-0/Roforge/tree/fix/mcp-catalog-skill-content/plugins/roforge-studio" target="_blank" rel="noopener noreferrer">Código-fonte do Roforge Studio</a></p>
      </div>
      <footer className="site-footer">
        <span>ROFORGE / PLUGINS</span>
        <span>Roforge Studio · desenvolvimento</span>
      </footer>
    </main>
  );
}
