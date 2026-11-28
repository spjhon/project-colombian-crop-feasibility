// src/lib/schemas/serviceUser.ts
import { z } from "zod";

export const documentTypeEnum = z.enum([
  "cedula",
  "cedula_extrangeria",
  "pasaporte",
  "nit",
  "targeta_identidad",
]);

export const serviceUserSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, { error: "El nombre debe tener al menos 3 letras." })
    .regex(/^[a-zA-ZÀ-ÿ\s'-]+$/, {
      error: "El nombre solo puede contener letras, espacios, guiones y apóstrofes.",
    }),

  email: z
    .email({ error: "El email no tiene un formato válido." })
    .trim()
    .refine(
      (val) => {
        const domain = val.split("@")[1] ?? "";
        return /^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(domain);
      },
      { error: "El dominio del email no es válido." }
    ),

  documentType: documentTypeEnum,

  documentNumber: z
    .string()
    .trim()
    .min(3, { error: "El número de documento debe tener al menos 3 dígitos." })
    .regex(/^\d+$/, { error: "El número de documento solo puede contener números." }),

  phone: z
    .string()
    .trim()
    .min(7, { error: "El teléfono debe tener al menos 7 dígitos." })
    .regex(/^\d+$/, { error: "El teléfono solo puede contener números." }),

password: z
  .string()
  .min(6, { error: "La contraseña debe tener al menos 6 caracteres." })
  .regex(/[a-zA-Z]/, { error: "La contraseña debe contener al menos una letra." })
  .regex(/^\S+$/, { error: "La contraseña no puede contener espacios en blanco." }),
});

export type ServiceUserInput = z.infer<typeof serviceUserSchema>;
export type DocumentType = z.infer<typeof documentTypeEnum>;