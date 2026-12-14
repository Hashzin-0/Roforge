import {SiteHero} from "@/components/site-hero";
import {Plug} from "lucide-react";
import {CatalogNav} from "@/components/catalog/catalog-nav";

export const metadata = {
  title: "Plugins — Catálogo Roforge",
  description: "Catálogo de plugins e integrações do Roforge. Em breve.",
};

export default function PluginPage() {
  return (
    <main className="site-shell">
      
      <SiteHero eyebrow={<>BIBLIOTECA / PLUGINS</>} title={<>Plugins</>} description={<>Um espaço dedicado a plugins e integrações do Roforge.</>}>
      </SiteHero>
      <CatalogNav active="plugin" />
      <div className="catalog-empty catalog-empty-page">
        <Plug size={28} />
        <strong>Em breve</strong>
        <p>O catálogo de plugins ainda não está disponível. Nenhum plugin pode ser listado ou instalado por esta página no momento.</p>
      </div>
      <footer className="site-footer">
        <span>ROFORGE / PLUGINS</span>
        <span>Em breve</span>
      </footer>
    </main>
  );
}
