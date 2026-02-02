import "server-only";
import { getSupabaseServerClient } from "@/lib/infrastructure/supabase.server";

/**
 * Único punto de creación de servicios y acceso a infraestructura en servidor.
 * Las API routes deben usar siempre createServerServices() y no instanciar nada directamente.
 * Al añadir un recurso: instanciar repository (con getSupabaseServerClient), service (con repository), y devolverlo aquí.
 */
export function createServerServices() {
  const supabase = getSupabaseServerClient();

  // Sin recursos aún. Ejemplo al añadir "contacts":
  // const contactsRepository = createContactsRepository(supabase);
  // const contactsService = createContactsService(contactsRepository);
  // return { contacts: contactsService, ... };

  return {
    _supabase: supabase,
  };
}

export { getSupabaseServerClient } from "@/lib/infrastructure/supabase.server";
