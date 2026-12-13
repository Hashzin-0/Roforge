import { createBrowserClient } from "@supabase/ssr";
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from "./config";

let singleton: ReturnType<typeof createBrowserClient> | undefined;

export function supabaseBrowser() {
  if (!singleton) singleton = createBrowserClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  return singleton;
}
