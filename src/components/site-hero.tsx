import type {ReactNode} from "react";

/** Shared page and detail hero. Presentation lives here; routes provide content. */
type SiteHeroProps = {
  eyebrow: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
  variant?: "page" | "detail" | "catalog" | "resource";
};

export function SiteHero({eyebrow,title,description,children,aside,variant="page"}:SiteHeroProps) {
 return <section className={`site-hero site-hero--${variant}`}>
  <div className="site-hero-main">
   <span className="eyebrow">{eyebrow}</span>
   <h1>{title}</h1>
   {description != null && <p>{description}</p>}
   {children}
  </div>
  {aside}
 </section>;
}
