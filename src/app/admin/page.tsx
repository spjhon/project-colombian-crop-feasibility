import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { connection } from "next/server";

export const instant = false

export default async function AdminLoginPage() {

  await connection();
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.auth.getClaims();

  // Si ya hay sesión, redirige al dashboard
  if (data?.claims) {
    redirect(`/admin/dashboard`);
  }



  return (
    <div className="w-full h-screen flex justify-center items-center">
        <AdminLoginForm></AdminLoginForm>
    </div>
  )
}
