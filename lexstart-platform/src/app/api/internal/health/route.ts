import { NextResponse } from "next/server";
import { getUser } from "@/lib/supabase/server";

/**
 * GET /api/internal/health — Requiere sesión válida (cookie JWT).
 * Sin sesión: 401. Con sesión: 200 y { ok, data: { supabase, user } }.
 */
export async function GET() {
  try {
    const user = await getUser();
    if (!user) {
      return NextResponse.json(
        { ok: false, error: { message: "No autenticado" } },
        { status: 401 }
      );
    }
    return NextResponse.json({
      ok: true,
      data: { supabase: "connected", user: { id: user.id, email: user.email } },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Error desconocido";
    return NextResponse.json(
      { ok: false, error: { message } },
      { status: 500 }
    );
  }
}
