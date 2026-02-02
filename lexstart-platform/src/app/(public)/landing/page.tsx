/**
 * Ruta (public): /landing — página pública.
 * Solo UI; sin lógica de negocio ni Supabase.
 */
export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-8">
      <h1 className="text-2xl font-semibold">Landing</h1>
    </div>
  );
}
