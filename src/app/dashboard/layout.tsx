import AuthListener from "@/components/auth/AuthListener";
import TanstackContext from "@/components/dashboard/TanstackContext";
import { AppSidebar } from "@/components/ui/app-sidebar";
import HeaderSidebar from "@/components/ui/HeaderSidebar";
import Loading from "@/components/ui/Loading";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import PermissionsLoaderContext from "@/context/PermissionsLoaderContext";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { UserContextDataType } from "@/types/internal_types";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { ReactNode, Suspense } from "react";

interface DashboardLayout {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayout) {
  const userPromise: Promise<UserContextDataType> = (async () => {
    await connection();
    const supabase = await createSupabaseServerClient();

    // 1. Obtenemos la sesión/claims de autenticación
    const { data: authData, error: authError } =
      await supabase.auth.getClaims();
    if (authError || !authData?.claims) {
      redirect(
        `/error?type=Error al extraer los datos del usuario: ${authError?.message ? authError.message : "No hay usuario."}`,
      );
    }

    const authId = authData.claims.sub;

    // 2. Consultamos la tabla de negocio 'service_user'
    // Ajusta 'auth_user_id' al nombre real de la columna que vincula con Auth
    const { data: serviceUserData, error: serviceError } = await supabase
      .from("service_users")
      .select("id, document_type, document_number, is_active")
      .eq("auth_user_id", authId)
      .eq("is_active", true)
      .single();

    if (serviceError) {
      redirect(
        `/error?type=Error al extraer los datos del usuario: ${serviceError.message}`,
      );
    }

    // 3. Consolidamos toda la información en un solo objeto
    return {
      // Datos de la cuenta (Auth)ag
      authId: authId,
      email: authData.claims.email,
      name: authData.claims.user_metadata?.name,

      // Datos de perfil de negocio (Base de datos pública)
      // Usamos el ID de esta tabla para el 'created_by' de tus plantillas
      id: serviceUserData?.id,
      document_type: serviceUserData?.document_type,
      document_number: serviceUserData?.document_number,
      is_active: serviceUserData?.is_active,
    };
  })();

  return (
    <>
      {/**Este suspence se activa al tener que espera las promesas que se mandan al componente PermissionsLoaderContext*/}
      <Suspense fallback={<Loading />}>
        <PermissionsLoaderContext userPromise={userPromise}>
          <AuthListener>
            <TanstackContext>
            <SidebarProvider>
              <AppSidebar />

              <SidebarInset className="md:m-0! ">
                <HeaderSidebar></HeaderSidebar>
                <main>{children}</main>
              </SidebarInset>
            </SidebarProvider>
            </TanstackContext>
          </AuthListener>
        </PermissionsLoaderContext>
      </Suspense>
    </>
  );
}
