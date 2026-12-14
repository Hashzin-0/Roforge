"use client";

import Link from "next/link";
import { useState } from "react";
import { LogIn, LogOut } from "lucide-react";
import { supabaseBrowser } from "@/lib/supabase/client";
import { useAuthUser } from "@/lib/supabase/use-auth";

function userDisplayName(metadata: Record<string, unknown>, email?: string) {
  const value = metadata.full_name ?? metadata.name;
  return typeof value === "string" && value.trim() ? value : email || "Minha conta";
}

export function GoogleAuthControl() {
  const { user, loading } = useAuthUser();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function signIn() {
    setBusy(true);
    setError(null);
    const { error: authError } = await supabaseBrowser().auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin + "/auth/callback" +(window.location.pathname==="/equipe"?"?next=%2Fequipe":"") }
    });
    if (authError) setError("Não foi possível iniciar o login Google: " + authError.message);
    setBusy(false);
  }

  async function signOut() {
    setBusy(true);
    setError(null);
    const { error: authError } = await supabaseBrowser().auth.signOut();
    if (authError) setError("Não foi possível sair: " + authError.message);
    setBusy(false);
  }

  const metadata = user?.user_metadata as Record<string, unknown> | undefined;
  const avatar = metadata && typeof metadata.avatar_url === "string" &&
    /^https:\/\//.test(metadata.avatar_url) ? metadata.avatar_url : null;

  return <div className="roforge-account">
    {loading ? <span className="roforge-account-loading">Conta…</span> : user ? <>
      <Link href="/perfil/me" className="roforge-account-user" title={user.email}>
        {avatar ? <span className="roforge-account-avatar" role="img" aria-label="Avatar do Google"
          style={{ backgroundImage: "url(" + JSON.stringify(avatar) + ")" }} /> : null}
        <span>{userDisplayName(metadata ?? {}, user.email)}</span>
      </Link>
      <button type="button" disabled={busy} onClick={() => void signOut()}><LogOut size={14} /> Sair</button>
    </> : <button type="button" disabled={busy} onClick={() => void signIn()}>
      <LogIn size={14} /> Entrar com Google
    </button>}
    {error ? <span className="roforge-account-error" role="alert">{error}</span> : null}
  </div>;
}
