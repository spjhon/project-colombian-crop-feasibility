"use server";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { ServiceUserInput } from "../zod-schemas/form-serviceUserCreation";



/**
 * This server action is responsible for registering a new user. The supabase function only creates the user in the auth schema; 
 * it is our responsibility to register the new user in the other tables, in service_users, and assign the respective tenant with which it was registered.
 * @returns JSON message with the error or success of the new user registration
 */
export async function registerUserAction( input: ServiceUserInput) {


const { fullName, documentType, documentNumber, phone, email, password } = input;

  // 4. Preparación de datos
  const userNameTrimmed = fullName.trim();
  const documentTypeTrimmed = documentType.trim();
  const documentNumberTrimmed = documentNumber.trim();
  const phoneTrimmed = phone.trim();
  const emailLowered = email.toLowerCase();
 

  const supabaseAdmin = createSupabaseAdminClient();



  // 5. Creación en Auth (Admin)
  const { data: userData, error: userError } = await supabaseAdmin.auth.admin.createUser({
    email: emailLowered,
    email_confirm: false,
    password: password,
    phone: phoneTrimmed,
    user_metadata: { name: userNameTrimmed }
  });

  if (userError) {
    console.error("Error Auth:", userError.message);
    return { error: "Error creando el registro: " + userError.message };
  }





  // 6. This code performs the necessary queries and writes to the tables with a deletion system in case something goes wrong. 
// If any of the following operations fails, the error catch block will delete the user from supabase, the one in the auth schema, 
// and thanks to the cascading delete feature of the database, everything written within this try block will also be deleted.
  try {



    // Insert en service_users
    const { data: serviceUser, error: InsertNewServiceUserError } = await supabaseAdmin
      .from("service_users")
      .insert({
        auth_user_id: userData.user.id,
        full_name: userNameTrimmed,
        document_type: documentTypeTrimmed, // Corregido a snake_case según tu tabla
        document_number: documentNumberTrimmed, // Corregido a snake_case según tu tabla
        is_active: true,
      })
      .select()
      .single();

    if (InsertNewServiceUserError) throw new Error("Algo salio mal insertanto el service user" +  InsertNewServiceUserError.message || "Algo salio mal checkenado el nuevo user");



// 7. AHORA: Dejar que Supabase envíe el correo usando el SMTP configurado (Resend)
  const { error: resendError } = await supabaseAdmin.auth.resend({
    type: 'signup',
    email: emailLowered,
  });

  if (resendError) throw new Error("Error enviando email de confirmación: " + resendError.message);

  // 8. Caso de éxito
  return { success: true, message: "Usuario registrado correctamente. Revisa tu correo para confirmar la cuenta." };


  } catch (err: unknown) {
    // ROLLBACK: Borrar el usuario de Auth si algo falló en la DB
    await supabaseAdmin.auth.admin.deleteUser(userData.user.id);
    const errorMessage = err instanceof Error ? "Error rollback: " + err.message : "Ah ocurrido un error inesperado al crear un usuario";
    return { error: errorMessage || "Ocurrió un error inesperado." };
  }



}