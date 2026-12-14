import {SiteHeader} from "@/components/site-header";

/** Páginas comuns: uma única instância de header por navegação. */
export default function SiteLayout({children}:Readonly<{children:React.ReactNode}>) {
 return <><div className="site-shell site-layout-header"><SiteHeader/></div>{children}</>;
}
