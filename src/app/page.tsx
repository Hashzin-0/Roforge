import {HomeCinema} from "@/components/home/home-cinema";
import {ResourceCarousel} from "@/components/catalog/resource-carousel";
import Link from "next/link";
import {
  Archive,
  ArrowRight,
  BookOpen,
  Bot,
  Boxes,
  Braces,
  Cable,
  Code2,
  Cuboid,
  Gamepad2,
  Heart,
  Plug,
  ScrollText,
  ShieldAlert,
  Users,
} from "lucide-react";
import {AnnouncementCarousel} from "@/components/home/announcement-carousel";
import {getCatalogIndex} from "@/lib/catalog";
import {getDirectiveIndex} from "@/lib/directives";
import {getJailbreakIndex} from "@/lib/jailbreaks";
import {getAssetIndex, getVaultIndex} from "@/lib/resource-catalog";
import {availabilityLabel, enginePreviews} from "@/lib/resource-lifecycle";

export const dynamic = "force-static";

const featureCardClass =
  "group flex min-w-0 flex-col gap-3 rounded-lg border border-[#333d2c] bg-[#171b15] p-5 text-[#e6ebde] no-underline transition-colors hover:border-[#718d56] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8cf7e] sm:p-6";

export default async function HomePage() {
  const [skills, agents, mcps, apis, directives, vaults, assets] =
    await Promise.all([
      getCatalogIndex("skill"),
      getCatalogIndex("agent"),
      getCatalogIndex("mcp"),
      getCatalogIndex("api"),
      getDirectiveIndex(),
      getVaultIndex(),
      getAssetIndex(),
    ]);
  const jailbreaks = getJailbreakIndex();
  const categories = [
    {name: "Skills", count: skills.length, Icon: BookOpen},
    {name: "Agentes", count: agents.length, Icon: Bot},
    {name: "MCPs", count: mcps.length, Icon: Cable},
    {name: "APIs", count: apis.length, Icon: Braces},
    {name: "Diretrizes", count: directives.length, Icon: ScrollText},
    {name: "Jailbreaks", count: jailbreaks.length, Icon: ShieldAlert},
    {name: "Vaults", count: vaults.length, Icon: Archive},
    {name: "Assets", count: assets.length, Icon: Boxes},
    {name: "Plugins", count: null, Icon: Plug},
  ];
  const availableCount = categories.reduce((sum, item) => sum + (item.count ?? 0), 0);
  const engines = Object.values(enginePreviews);

  return (
    <main className="site-shell">
      

      <HomeCinema/>
      <div className="home-announcements">
        <AnnouncementCarousel announcements={[{id:"news-default",title:"Novidades do Roforge",body:"Explore o editor e o catálogo comunitário de ferramentas para Roblox.",href:"/catalogo",priority:0}]}/>
      </div>

      <section className="home-stats" aria-label="Recursos do catálogo">
        <div><strong>{skills.length}</strong><span>Skills catalogadas</span></div>
        <div><strong>{agents.length}</strong><span>Agentes</span></div>
        <div><strong>{mcps.length}</strong><span>MCPs cadastrados</span></div>
        <div><strong>{apis.length}</strong><span>APIs</span></div>
      </section>

      <section id="plataforma" className="home-platform-story" aria-labelledby="home-platform-heading">
        <div className="home-story-art" aria-hidden="true"><span>ROFORGE / ENGINE</span></div>
        <div className="home-story-copy">
          <span className="eyebrow">PLATAFORMA</span>
          <h2 id="home-platform-heading">Da ideia ao Studio.</h2>
          <p>Combine canvas, camadas e propriedades para criar interfaces Roblox. Use a API e o MCP para integrar o fluxo às suas ferramentas.</p>
          <Link href="/engines?tab=interfaces">Explorar a Engine <ArrowRight size={17}/></Link>
          <Link href="/catalogo/api" className="home-story-api"><Code2 size={17}/> Documentação da API</Link>
        </div>
      </section>

      <section className="home-featured" aria-labelledby="home-library-heading">
        <div className="section-heading">
          <div>
            <span className="eyebrow">BIBLIOTECA ATUALIZADA</span>
            <h2 id="home-library-heading">Explore os recursos diretamente</h2>
          </div>
          <p>{availableCount} recursos catalogados nas áreas com contagem disponível. Plugins estão em preparação.</p>
        </div>
        <div className="home-resource-shelves">
          <ResourceCarousel title="Skills" description="Ferramentas especializadas disponíveis na biblioteca." viewAllHref="/catalogo/skill" items={skills.map(item=>({href:"/catalogo/skill/"+encodeURIComponent(item.slug),title:item.title,description:item.description,category:item.category,origin:item.origin}))}/>
          <ResourceCarousel title="Agents" description="Agentes e fluxos organizados por especialidade." viewAllHref="/catalogo/agent" items={agents.map(item=>({href:"/catalogo/agent?item="+encodeURIComponent(item.slug),title:item.title,description:item.description,category:item.category,origin:item.origin}))}/>
          <ResourceCarousel title="MCPs" description="Servidores e integrações." viewAllHref="/catalogo/mcp" items={mcps.map(item=>({href:"/catalogo/mcp?item="+encodeURIComponent(item.slug),title:item.title,description:item.description,category:item.category,origin:item.origin}))}/>
          <ResourceCarousel title="APIs" description="Contratos para criar e integrar." viewAllHref="/catalogo/api" items={apis.map(item=>({href:"/catalogo/api/"+encodeURIComponent(item.slug),title:item.title,description:item.description,category:item.category,origin:item.origin}))}/>
        </div>
        <p className="home-partner-note">
          Recursos próprios, externos e de parceiros são identificados por origem e autoria na biblioteca.
        </p>
      </section>

      <section className="home-featured" aria-labelledby="home-next-heading">
        <div className="section-heading">
          <div>
            <span className="eyebrow">EVOLUÇÃO E COMUNIDADE</span>
            <h2 id="home-next-heading">O que vem a seguir</h2>
          </div>
          <p>Acompanhe módulos em desenvolvimento, lançamentos e contribuições da comunidade.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <Link href="/engines?tab=editor" className={featureCardClass}>
            <Cuboid className="text-[#b9d99a]" size={24} aria-hidden="true" />
            <h3 className="text-lg font-semibold">Próximos motores</h3>
            <div className="space-y-2 text-xs leading-6 text-[#a9b59e]">
              {engines.map((engine) => (
                <div key={engine.slug} className="flex flex-wrap justify-between gap-x-2">
                  <span className="inline-flex items-center gap-1.5">
                    {engine.slug === "editor-jogo" ? <Gamepad2 size={13} /> : <Cuboid size={13} />}
                    {engine.title}
                  </span>
                  <span className="text-[#b8d99a]">{availabilityLabel(engine.availability)}</span>
                </div>
              ))}
            </div>
            <span className="mt-auto inline-flex items-center gap-2 pt-3 text-xs font-semibold text-[#c4dfa8]">
              Ver motores e roadmaps <ArrowRight size={15} />
            </span>
          </Link>
          <Link href="/catalogo" className={featureCardClass}>
            <Users className="text-[#b9d99a]" size={24} aria-hidden="true" />
            <h3 className="text-lg font-semibold">Catálogo e comunidade</h3>
            <p className="text-sm leading-7 text-[#9aa392]">
              Explore recursos oficiais e da comunidade em uma única biblioteca, com filtros por origem.
            </p>
            <span className="mt-auto inline-flex items-center gap-2 pt-3 text-xs font-semibold text-[#c4dfa8]">
              Explorar catálogo <ArrowRight size={15} />
            </span>
          </Link>
          <Link href="/perfil?tab=desejos" className={featureCardClass}>
            <Heart className="text-[#b9d99a]" size={24} aria-hidden="true" />
            <h3 className="text-lg font-semibold">Lista de desejos</h3>
            <p className="text-sm leading-7 text-[#9aa392]">
              Acompanhe os lançamentos planejados e registre interesse nas próximas funcionalidades.
            </p>
            <span className="mt-auto inline-flex items-center gap-2 pt-3 text-xs font-semibold text-[#c4dfa8]">
              Consultar desejos <ArrowRight size={15} />
            </span>
          </Link>
        </div>
      </section>

      <footer className="site-footer">
        <strong className="tracking-[.14em] text-[#b6c9a2]">ROFORGE</strong>
        <span>Roblox UI Forge · Projeto open source</span>
      </footer>
    </main>
  );
}
