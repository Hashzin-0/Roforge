"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
import { useAuthUser } from "@/lib/supabase/use-auth";

type AuthorizationDetails = {
  client?: { name?: string; client_name?: string };
  client_name?: string;
  scopes?: string[];
  scope?: string;
  redirect_uri?: string;
};
export function McpOAuthConsent() {
  const params=useSearchParams();
  const authorizationId=params.get("authorization_id");
  const {user,loading}=useAuthUser();
  const [details,setDetails]=useState<AuthorizationDetails|null>(null);
  const [error,setError]=useState<string|null>(null);
  const [busy,setBusy]=useState(false);
  useEffect(()=>{
    if(!authorizationId||!user)return;
    let active=true;
    void supabaseBrowser().auth.oauth.getAuthorizationDetails(authorizationId).then(({data,error})=>{
      if(!active)return;
      if(error)setError(error.message);
      else setDetails(data as AuthorizationDetails);
    });
    return()=>{active=false;};
  },[authorizationId,user?.id]);
  async function signIn(){
    if(!authorizationId)return;
    setBusy(true);
    const next="/oauth/consent?authorization_id="+encodeURIComponent(authorizationId);
    const {error}=await supabaseBrowser().auth.signInWithOAuth({
      provider:"google",
      options:{redirectTo:window.location.origin+"/auth/callback?next="+encodeURIComponent(next)}
    });
    if(error){setError(error.message);setBusy(false);}
  }
  async function decide(approve:boolean){
    if(!authorizationId)return;
    setBusy(true);setError(null);
    const result=approve?await supabaseBrowser().auth.oauth.approveAuthorization(authorizationId)
      :await supabaseBrowser().auth.oauth.denyAuthorization(authorizationId);
    if(result.error){setError(result.error.message);setBusy(false);return;}
    const target=result.data?.redirect_url;
    if(!target){setError("Redirecionamento OAuth ausente.");setBusy(false);return;}
    window.location.assign(target);
  }
  return <main style={{maxWidth:520,margin:"8vh auto",padding:28,border:"1px solid #394334",borderRadius:14}}>
    <h1>Conectar Roforge MCP</h1>
    {!authorizationId?<p>Identificador de autorização ausente.</p>:loading?<p>Verificando sessão…</p>:!user?<>
      <p>Entre com sua conta Google para autorizar o cliente MCP. Nenhuma senha será compartilhada com o MCP.</p>
      <button onClick={()=>void signIn()} disabled={busy}>Entrar com Google</button>
    </>:!details?<p>Carregando permissões da conexão…</p>:<>
      <p>O aplicativo <strong>{details.client?.client_name||details.client?.name||details.client_name||"Cliente MCP"}</strong> solicitou acesso à sua conta Roforge.</p>
      <p>Escopos solicitados: {Array.isArray(details.scopes)?details.scopes.join(", "):details.scope||"Padrão"}</p>
      <p>Esta autorização permite ao cliente solicitar operações em projetos e ferramentas MCP sob as políticas de acesso da sua conta. Revogue a conexão no Supabase quando necessário.</p>
      <div style={{display:"flex",gap:12}}>
        <button type="button" onClick={()=>void decide(true)} disabled={busy}>Autorizar</button>
        <button type="button" onClick={()=>void decide(false)} disabled={busy}>Negar</button>
      </div>
    </>}
    {error?<p role="alert">{error}</p>:null}
  </main>;
}
