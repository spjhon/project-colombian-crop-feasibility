"use server";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export async function resendConfirmationEmail(email: string) {
  const supabaseAdmin = createSupabaseAdminClient();
  const emailLowered = email.toLowerCase();

  // Reenviar el correo de confirmación usando el SMTP configurado en Supabase (Resend).
  // No crea usuario nuevo, no toca la contraseña y no inicia sesión automáticamente.
  const { error } = await supabaseAdmin.auth.resend({
    type: "signup",
    email: emailLowered,
  });

  if (error) {
    return { error: "No se pudo reenviar el correo: " + error.message };
  }

  return { success: true, message: "Correo de confirmación reenviado." };
}