"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, ExternalLink, LoaderCircle, ShieldCheck, Unlink } from "lucide-react";
import { supabaseBrowser } from "@/lib/supabase/client";
import { useAuthUser } from "@/lib/supabase/use-auth";

type Account = { connected: true; roblox_user_id: string; scopes: string } | { connected: false };
type ApiError = { error?: string; message?: string };

const errors: Record<string, string> = {
  AUTH_REQUIRED: "Entre na sua conta Roforge para continuar.",
  OAUTH_UNCONFIGURED: "A conex�o Roblox ainda n�o est� configurada no servidor.",
  STUDIO_STORAGE_UNCONFIGURED: "O armazenamento seguro do servidor ainda n�o est� configurado.",
  ORIGIN_MISMATCH: "A solicita��o veio de uma origem inesperada. Atualize a p�gina e tente novamente.",
  RATE_LIMITED: "Muitas tentativas em sequ�ncia. Aguarde um minuto e tente novamente.",
  ROBLOX_OAUTH_START_FAILED: "N�o foi poss�vel iniciar a autoriza��o Roblox.",
  ROBLOX_ACCOUNT_STATUS_FAILED: "N�o foi poss�vel consultar a conta Roblox conectada.",
  ROBLOX_DISCONNECT_FAILED: "N�o foi poss�vel desconectar a conta Roblox. Tente novamente.",
};

async function accessToken() {
  const { data, error } = await supabaseBrowser().auth.getSession();
  if (error || !data.session?.access_token) throw new Error(errors.AUTH_REQUIRED);
  return data.session.access_token;
}

function playFeedbackTone(success: boolean) {
  try {
    const AudioContextClass = window.AudioContext;
    if (!AudioContextClass) return;
    const context = new AudioContextClass();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = success ? 660 : 260;
    gain.gain.setValueAtTime(0.025, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.11);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.11);
    oscillator.addEventListener("ended", () => void context.close(), { once: true });
  } catch {
    // Audio feedback is optional; the status text and button state remain available.
  }
}

async function apiError(response: Response) {
  const body = await response.json().catch(() => ({})) as ApiError;
  return new Error(errors[body.error ?? ""] ?? body.message ?? "A opera��o n�o foi conclu�da. Tente novamente.");
}

export function RobloxAccountConnect() {
  const { user, loading: authLoading } = useAuthUser();
  const [account, setAccount] = useState<Account | null>(null);
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const refresh = useCallback(async () => {
    if (!user) { setAccount(null); return; }
    setLoading(true);
    try {
      const token = await accessToken();
      const response = await fetch("/api/studio/roblox/account", {
        headers: { Authorization: `Bearer ${token}` }, cache: "no-store",
      });
      if (!response.ok) throw await apiError(response);
      setAccount(await response.json() as Account);
    } catch (error) {
      setAccount(null);
      setIsError(true);
      setMessage(error instanceof Error ? error.message : "N�o foi poss�vel consultar a conex�o.");
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { void refresh(); }, [refresh]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const result = params.get("roblox");
    if (!result) return;
    const feedback: Record<string, { text: string; error: boolean }> = {
      connected: { text: "Conta Roblox conectada. O Roforge j� pode solicitar uploads autorizados.", error: false },
      denied: { text: "A autoriza��o foi cancelada na Roblox. Nenhuma conta foi conectada.", error: true },
      error: { text: "N�o foi poss�vel concluir a autoriza��o. Confira a configura��o e tente novamente.", error: true },
    };
    const resultMessage = feedback[result];
    if (resultMessage) {
      setMessage(resultMessage.text);
      setIsError(resultMessage.error);
    }
    params.delete("roblox");
    const query = params.toString();
    window.history.replaceState(window.history.state, "", window.location.pathname + (query ? `?${query}` : "") + window.location.hash);
    void refresh();
  }, [refresh]);

  async function connect() {
    setBusy(true);
    setMessage("");
    setIsError(false);
    try {
      const token = await accessToken();
      const response = await fetch("/api/studio/roblox/authorize", {
        method: "POST", headers: { Authorization: `Bearer ${token}` }, cache: "no-store",
      });
      if (!response.ok) throw await apiError(response);
      const body = await response.json() as { authorization_url?: string };
      const destination = new URL(body.authorization_url ?? "");
      if (destination.origin !== "https://apis.roblox.com" || destination.pathname !== "/oauth/v1/authorize")
        throw new Error("O servidor retornou um destino de autoriza��o inv�lido.");
      playFeedbackTone(true);
      window.location.assign(destination.toString());
    } catch (error) {
      playFeedbackTone(false);
      setIsError(true);
      setMessage(error instanceof Error ? error.message : "N�o foi poss�vel iniciar a autoriza��o.");
      setBusy(false);
    }
  }

  async function disconnect() {
    setBusy(true);
    setMessage("");
    setIsError(false);
    try {
      const token = await accessToken();
      const response = await fetch("/api/studio/roblox/account", {
        method: "DELETE", headers: { Authorization: `Bearer ${token}` }, cache: "no-store",
      });
      if (!response.ok) throw await apiError(response);
      setAccount({ connected: false });
      setMessage("Conta Roblox desconectada e tokens removidos do Roforge.");
      playFeedbackTone(true);
    } catch (error) {
      setIsError(true);
      setMessage(error instanceof Error ? error.message : "N�o foi poss�vel desconectar a conta.");
      playFeedbackTone(false);
    } finally {
      setBusy(false);
    }
  }

  const waiting = authLoading || loading;
  const connected = account?.connected === true;

  return <section className="roblox-oauth" aria-labelledby="roblox-oauth-title">
    <div className="roblox-oauth-mark" aria-hidden="true"><ShieldCheck size={21} /></div>
    <div className="roblox-oauth-copy">
      <div className="roblox-oauth-heading">
        <h2 id="roblox-oauth-title">Conta Roblox para o Studio</h2>
        <span className={`roblox-oauth-state${connected ? " is-connected" : ""}`}>
          <span className="roblox-oauth-state-dot" />
          {waiting ? "Verificando" : connected ? "Conectada" : user ? "Desconectada" : "Entre primeiro"}
        </span>
      </div>
      <p>Autorize o Roforge a consultar seus ativos e publicar imagens na sua pr�pria conta Roblox para us�-las nas interfaces do Studio. Sua senha Roblox n�o � compartilhada com o Roforge.</p>
      {connected ? <a className="roblox-oauth-profile" href={`https://www.roblox.com/users/${account.roblox_user_id}/profile`} target="_blank" rel="noopener noreferrer">
        Conta Roblox vinculada � {account.roblox_user_id} <ExternalLink size={13} />
      </a> : null}
      {!user && !authLoading ? <p className="roblox-oauth-hint">Entre no Roforge usando o bot�o de conta no cabe�alho para vincular sua Roblox.</p> : null}
      {message ? <p className={`roblox-oauth-message${isError ? " is-error" : ""}`} role={isError ? "alert" : "status"} aria-live="polite">{message}</p> : null}
    </div>
    <div className="roblox-oauth-actions">
      {connected ? <button type="button" className="roblox-oauth-button is-secondary" onClick={() => void disconnect()} disabled={waiting || busy}>
        {busy ? <LoaderCircle className="is-spinning" size={15} /> : <Unlink size={15} />}{busy ? "Desconectando" : "Desconectar"}
      </button> : <button type="button" className="roblox-oauth-button" onClick={() => void connect()} disabled={!user || waiting || busy}>
        {busy ? <LoaderCircle className="is-spinning" size={15} /> : <Check size={15} />}{busy ? "Abrindo Roblox" : "Conectar com Roblox"}
      </button>}
    </div>
  </section>;
}

