import VisualEditor from "@/components/editor/visual-editor";
import {SiteHeader} from "@/components/site-header";
export const metadata={title:"Editor visual — Roforge",description:"Construa interfaces Roblox no editor visual Roforge."};
export default function EditorPage(){return <div className="editor-route"><SiteHeader active="editor"/><VisualEditor/></div>;}