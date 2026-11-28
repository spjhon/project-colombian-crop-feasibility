"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { AuthError } from "@supabase/supabase-js";

export const AdminLoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const passwordField = (
    <div className="grid gap-2 ">
      <div className="flex items-center">
        <Label htmlFor="password">Contraseña</Label>
      </div>
      <Input
        id="password"
        type="password"
        name="password"
        required
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
          if (error) setError(null);
        }}
      />
    </div>
  );

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLoading(true);
    setError(null);

    const supabase = createSupabaseBrowserClient();

    try {
      const emailLowered = email.toLowerCase().trim();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: emailLowered,
        password,
      });

      if (signInError) throw signInError;

      // Login exitoso: NO hacemos setIsLoading(false) aquí.
      // Mantenemos el botón deshabilitado hasta que la navegación ocurra,
      // evitando el parpadeo de "habilitado" antes del redirect.
      //await new Promise(resolve => setTimeout(resolve, 5000));
      router.push(`/admin/dashboard`);
      setIsLoading(false);
    } catch (error: unknown) {
      if (error instanceof AuthError) {
        setError(error.message);
        console.dir(error);
      } else {
        setError("Ha ocurrido un error inesperado");
      }
      setIsLoading(false); // Solo rehabilitamos el botón si hubo error
    }
  };

  return (
    <div className="flex flex-col gap-6 border border-black rounded-xs w-100 mx-auto my-auto">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Login</CardTitle>
          <CardDescription>Hola ADMIN, ingresa...</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} method="POST">
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="m@ejemplo.com"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                />
              </div>

              {passwordField}

              <Button type="submit" className="w-full" disabled={isLoading}>
                {!isLoading ? "Ingresa con contraseña" : "Entrando"}
              </Button>

              {/* Error debajo del botón */}
              {error && (
                <p className="text-sm text-red-500 text-center">{error}</p>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};