import { createSupabaseServerClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

/**
 * Route handler que realiza un logout a través de esta API si JavaScript no está habilitado al momento del login.
 * @param request La petición que solicita la ejecución de este route handler
 * @returns Redirecciones según la estructura de la URL en la petición
 */
export async function POST(request: NextRequest) {
  // Creamos el cliente y cerramos sesión.
  // Esto limpia las cookies en el servidor.
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    return NextResponse.redirect(
      new URL(
        `/error?type=${encodeURIComponent(
          "Error al intentar hacer logout por medio de API"
        )}`,
        request.url
      ),
      { status: 303 }
    );
  }

  // Redirigimos al login con status 303 (estándar después de un POST)
  return NextResponse.redirect(new URL("/auth", request.url), {
    status: 303,
  });
}