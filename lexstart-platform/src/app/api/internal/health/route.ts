import { NextResponse } from "next/server";
import { createServerServices } from "@/lib/services/server";

/**
 * GET /api/internal/health — Prueba de conexión a Supabase.
 * No es un recurso de negocio; solo verifica que el cliente puede hablar con el proyecto.
 */
export async function GET() {
  try {
    const { _supabase } = createServerServices();
    // Prueba mínima: obtener sesión (no requiere tablas)
    const { error } = await _supabase.auth.getSession();

    if (error) {
      return NextResponse.json(
        { ok: false, error: { message: error.message, code: error.code } },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      data: { supabase: "connected" },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Error desconocido";
    return NextResponse.json(
      { ok: false, error: { message } },
      { status: 500 }
    );
  }
}
