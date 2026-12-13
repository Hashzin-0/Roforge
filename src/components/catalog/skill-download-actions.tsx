import {Download,FileText} from "lucide-react";
type Props={kind:"skill"|"agent";slug:string;markdownUrl?:string;hasCompletePackage:boolean};
export function SkillDownloadActions({kind,slug,markdownUrl,hasCompletePackage}:Props){
 return <div className="skill-download-actions">
  {markdownUrl&&<a className="skill-download-option" href={markdownUrl} download={markdownUrl.startsWith("/")} target={markdownUrl.startsWith("http")?"_blank":undefined} rel="noreferrer">
   <span className="skill-download-option-main"><FileText size={15}/>{kind==="skill"?"Baixar SKILL.md":"Baixar agente .md"}</span><span className="skill-download-format">.md</span>
  </a>}
  {hasCompletePackage&&<a className="skill-download-option skill-download-complete" href={"/api/v3/catalog/"+kind+"/"+encodeURIComponent(slug)+"/archive"}>
   <span className="skill-download-option-main"><Download size={15}/>Completo</span><span className="skill-download-format">.zip</span>
  </a>}
 </div>;
}
