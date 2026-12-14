import Link from "next/link";
import {notFound} from "next/navigation";
import {revalidatePath} from "next/cache";
import {z} from "zod";
import {authorResources} from "@/lib/catalog-authors";
import {serverTeamSession} from "@/lib/server/team-roles";
import {adminClient} from "@/lib/server/community-phase4-core";

export default async function AuthorPage({params}:{params:Promise<{nome:string}>}){
 const {nome}=await params;
 const entries=(await authorResources()).filter(x=>x.author===nome);
 if(!entries.length)notFound();
 const editable=(role?:string)=>role==="owner"||(role==="admin"&&nome!=="Roforge");
 const staff=await serverTeamSession();
 const db=adminClient();
 const profile=db?await db.from("catalog_author_profiles").select("bio,manager_id").eq("author",nome).maybeSingle():null;
 const manager=profile?.data?.manager_id&&db?await db.from("profiles").select("username,display_name").eq("id",profile.data.manager_id).maybeSingle():null;
 async function save(form:FormData){
  "use server";
  const actor=await serverTeamSession();
  if(!actor||!(actor.role==="owner"||(actor.role==="admin"&&nome!=="Roforge")))throw Error("Permissão insuficiente");
  const database=adminClient();
  if(!database)throw Error("Banco indisponível");
  const bio=z.string().trim().max(1000).parse(form.get("bio"));
  const username=z.string().trim().max(100).parse(form.get("username")??"");
  const proof=z.string().trim().max(1000).parse(form.get("proof")??"");
  let transfer:{manager_id:string;verification_note:string;verified_by:string}|undefined;
  if(username){
   if(nome==="Roforge"||proof.length<12)throw Error("Informe a evidência da verificação de autoria.");
   const {data}=await database.from("profiles").select("id").eq("username",username).single();
   if(!data)throw Error("Perfil não encontrado.");
   const {data:auth}=await database.auth.admin.getUserById(data.id);
   if(!auth.user?.email_confirmed_at)throw Error("Conta ainda não confirmada.");
   transfer={manager_id:data.id,verification_note:proof,verified_by:actor.id};
  }
  const {error}=await database.from("catalog_author_profiles").upsert({author:nome,bio,...transfer},{onConflict:"author",defaultToNull:false});
  if(error)throw Error("Falha ao salvar o perfil.");
  revalidatePath("/autores/"+encodeURIComponent(nome));
 }
 return <main className="site-shell"><Link href="/autores">Autores</Link><h1>{nome}</h1><p>{profile?.data?.bio}</p><p>Administração das publicações: {manager?.data?<Link href={"/perfil/"+manager.data.username}>{manager.data.display_name}</Link>:"Roforge"}</p>
 {editable(staff?.role)&&<form action={save} className="community-form"><label>Biografia<textarea name="bio" defaultValue={profile?.data?.bio??""} maxLength={1000}/></label>{nome!=="Roforge"&&<><label>Transferir administração para o usuário verificado<input name="username"/></label><label>Evidência de autoria verificada pela equipe<textarea name="proof"/></label></>}<button>Salvar perfil</button></form>}
 <h2>Recursos do autor</h2><ul>{entries.map(x=><li key={x.url}><Link href={x.url}>{x.title}</Link></li>)}</ul></main>;
}
