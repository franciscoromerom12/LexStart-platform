import { NextResponse } from "next/server";

/**
 * GET /api/internal/env-check
 * Comprueba que la app ve las variables de Supabase (sin mostrar la clave).
 * Útil para depurar "Invalid API key".
 */
export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  const hasUrl = Boolean(url);
  const hasKey = Boolean(key);
  let keyFormat: string = "vacío";
  if (key) {
    const k = key.replace(/^["']|["']$/g, "").trim(); // quitar comillas que se hayan colado
    if (k.startsWith("eyJ")) keyFormat = "JWT (legacy anon)";
    else if (k.startsWith("sb_publishable_")) keyFormat = "Publishable";
    else if (k.startsWith("sb_secret_")) keyFormat = "Secret (no usar en cliente)";
    else keyFormat = "formato no reconocido (¿comillas o espacio al inicio?)";
  }

  return NextResponse.json({
    ok: true,
    env: {
      hasUrl,
      hasKey,
      keyFormat,
      urlPreview: hasUrl ? `${url.slice(0, 35)}...` : null,
      hint: !hasKey || !hasUrl
        ? "Pon .env.local en la carpeta donde está package.json (lexstart-platform). Variables: NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY. Reinicia el servidor (pnpm run dev)."
        : keyFormat === "JWT (legacy anon)"
          ? "Si en Supabase desactivaste 'Legacy' keys, usa la Publishable key en .env.local."
          : keyFormat === "Publishable"
            ? "Cliente actual puede requerir legacy anon (JWT). Prueba la clave Legacy anon en Supabase → API Keys."
            : "Revisa que la clave sea la anon/public del proyecto correcto.",
    },
  });
}
