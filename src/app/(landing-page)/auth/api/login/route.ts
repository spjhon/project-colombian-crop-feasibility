import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/**
 * Route handler que maneja el login vía API cuando JavaScript está deshabilitado en el navegador.
 * @param request La petición que solicita la ejecución de este route handler
 * @returns Redirecciones según la estructura de la URL en la petición
 */
export async function POST(request: NextRequest) {
  // Extraemos los datos del formulario
  const formData = await request.formData();
  const email = formData.get("email");
  const password = formData.get("password");

  const supabaseServer = await createSupabaseServerClient();

  // Verificamos que email y password sean al menos strings
  if (typeof email !== "string" || typeof password !== "string") {
    return NextResponse.redirect(
      new URL(`/error?type=${encodeURIComponent("invalid-form")}`, request.url),
      { status: 303 }
    );
  }

  // Pasamos los datos a Supabase para hacer el login
  const { data, error } = await supabaseServer.auth.signInWithPassword({
    email,
    password,
  });

  // Extraemos la información del usuario tras el login
  const userData = data?.user;

  /* Nota de seguridad: una contraseña correcta no es suficiente.
     En la app con tenants se verificaba que el usuario tuviera acceso explícito al tenant.
     En esta app sin tenants, solo validamos que el login haya sido exitoso y que exista el usuario.
  */
  if (error || !userData) {
    // Si hay error, cerramos sesión por seguridad y redirigimos a la página de error
    await supabaseServer.auth.signOut();

    return NextResponse.redirect(
      new URL(
        `/error?type=${encodeURIComponent(
          error?.message ??
            "Error al intentar hacer login por medio de route handler"
        )}`,
        request.url
      ),
      { status: 303 }
    );
  }

  // Si todo va bien, redirigimos al área protegida
  return NextResponse.redirect(new URL("/dashboard", request.url), {
    status: 303,
  });
}