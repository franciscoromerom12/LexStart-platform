/**
 * Layout para rutas protegidas (backoffice).
 * Aquí irá la verificación de sesión (middleware o getServerSession).
 * Solo composición de UI; sin lógica de negocio.
 */
export default function BackofficeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
