/**
 * Layout para rutas públicas (sin sesión): landing, login, etc.
 * Solo composición de UI; sin lógica de negocio.
 */
export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
