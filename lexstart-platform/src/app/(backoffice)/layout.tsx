import { redirect } from "next/navigation";
import { getUser } from "@/lib/supabase/server";

/**
 * Layout para rutas protegidas (backoffice).
 * Verifica sesión en servidor y redirige a /login si no hay usuario.
 */
export default async function BackofficeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUser();
  if (!user) {
    redirect("/login");
  }
  return <>{children}</>;
}
