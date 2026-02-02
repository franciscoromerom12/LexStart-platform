import "server-only";
import { createClient } from "@supabase/supabase-js";
import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Cliente de Supabase para uso en servidor (API routes, services, repositories).
 * Solo se usa desde código server-only. Nunca exponer en cliente.
 * Para auth con cookies usar @supabase/ssr (createServerClient) en API routes.
 */
function getSupabaseServerClient(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error(
      "Faltan variables de Supabase. Revisa .env.local (NEXT_PUBLIC_SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY o NEXT_PUBLIC_SUPABASE_ANON_KEY)."
    );
  }

  return createClient(url, key);
}

export { getSupabaseServerClient };
