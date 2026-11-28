import { Database } from '@/types/database.types'
import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })
   const applicationPath = request.nextUrl.pathname;

    if (
  applicationPath.startsWith("/cdn") ||
    applicationPath.startsWith("/_next") ||
    applicationPath.startsWith("/.next") ||
    applicationPath.startsWith("/api") ||
    applicationPath.includes(".") ||
    applicationPath.includes("_next") ||
    applicationPath.includes(".next") ||
    applicationPath.startsWith("/not-found") ||
    applicationPath.startsWith("/error")
    
  ) {
   
    return supabaseResponse;
  }

  if (applicationPath === "/" || applicationPath === "/admin" || applicationPath === "/about") {
    return supabaseResponse;
  }

  // With Fluid compute, don't put this client in a global environment
  // variable. Always create a new one on each request.
  const supabase = createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
          Object.entries(headers).forEach(([key, value]) =>
            supabaseResponse.headers.set(key, value)
          )
        },
      },
    }
  )

  // Do not run code between createServerClient and
  // supabase.auth.getClaims(). A simple mistake could make it very hard to debug
  // issues with users being randomly logged out.

  // IMPORTANT: If you remove getClaims() and you use server-side rendering
  // with the Supabase client, your users may be randomly logged out.
  const { data } = await supabase.auth.getClaims()

  const sessionUser = data?.claims





// ==========================================
  // VERIFICACIÓN DE is_active
  // ==========================================
  // Si hay sesión pero el usuario está inactivo, se le bloquea el acceso
  // a cualquier zona protegida. Se revisa antes de /admin/dashboard y antes
  // del check general de !sessionUser, para que cubra todo.
  if (sessionUser) {
    const isActive = sessionUser.app_metadata?.is_active ?? false;

    if (!isActive) {
      const inactiveUrl = new URL("/error?type=Usuario no autorizado", request.url);
      const response = NextResponse.redirect(inactiveUrl);

      // Sincronizar cookies antes de retornar
      supabaseResponse.cookies.getAll().forEach((c) => {
        response.cookies.set(c.name, c.value, c);
      });

      // Eliminar cookies de auth para forzar logout
      request.cookies.getAll().forEach((c) => {
        if (c.name.includes("auth-token")) response.cookies.delete(c.name);
      });

      return response;
    }
  }





  //PROTECCION DE RUTAS

  if (applicationPath.startsWith("/admin/dashboard")){
    
    const isPlatformAdmin = (sessionUser?.app_metadata?.is_super_admin ?? false)

   

    if (!sessionUser || !isPlatformAdmin) {
      // Si no hay usuario y esta en la seccion del dashboard del admin
      const adminloginUrl = new URL("/admin", request.url)
      const response = NextResponse.redirect(adminloginUrl);

      // --- PASO VITAL: Sincronizar cookies antes de retornar ---
      supabaseResponse.cookies.getAll().forEach((c) => {
        response.cookies.set(c.name, c.value, c);
      });

      request.cookies.getAll().forEach((c) => {
        if (c.name.includes("auth-token")) response.cookies.delete(c.name);
      });

      return response;
    }else{
      return supabaseResponse;
    }

    
  }








  if (
    !sessionUser &&
    !request.nextUrl.pathname.startsWith('/auth')
  ) {
    // no user, potentially respond by redirecting the user to the login page
    const url = request.nextUrl.clone()
    url.pathname = '/auth'
    return NextResponse.redirect(url)
  }

  // IMPORTANT: You *must* return the supabaseResponse object as it is. If you're
  // creating a new response object with NextResponse.next() make sure to:
  // 1. Pass the request in it, like so:
  //    const myNewResponse = NextResponse.next({ request })
  // 2. Copy over the cookies, like so:
  //    myNewResponse.cookies.setAll(supabaseResponse.cookies.getAll())
  // 3. Change the myNewResponse object to fit your needs, but avoid changing
  //    the cookies!
  // 4. Finally:
  //    return myNewResponse
  // If this is not done, you may be causing the browser and server to go out
  // of sync and terminate the user's session prematurely!

  return supabaseResponse
}