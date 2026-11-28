"use client";

import { useContext } from "react";


import {
  User,
  Mail,
  IdCard,
  ShieldCheck,
  Calendar,
  FileCheck2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { PermissionsContext } from "@/context/PermissionsLoaderContext";

export default function PerfilUsuario() {
  const contextRecived = useContext(PermissionsContext);
  const user = contextRecived?.PermissionsContextValue.user;

  const getInitials = (name?: string) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();
  };

  if (!user) {
    return (
      <div className="p-8 space-y-6 max-w-5xl mx-auto animate-pulse">
        <div className="flex items-center gap-6 pb-6 border-b">
          <div className="h-20 w-20 bg-muted rounded-full" />
          <div className="space-y-3 flex-1">
            <div className="h-6 bg-muted rounded w-1/4" />
            <div className="h-4 bg-muted rounded w-1/3" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="h-32 bg-muted rounded-xl md:col-span-2" />
          <div className="h-32 bg-muted rounded-xl" />
        </div>
      </div>
    );
  }

  const currentDate = new Date().toLocaleDateString("es-CO", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="p-6 md:p-8 space-y-8 max-w-6xl mx-auto">
      {/* BANNER DE BIENVENIDA */}
      <div className="relative overflow-hidden rounded-2xl border bg-linear-to-r from-primary/3 to-primary/1 p-6 md:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-5 text-center md:text-left flex-col md:flex-row">
            <Avatar className="h-20 w-20 border-2 border-primary/20 shadow-sm rounded-full">
              <AvatarFallback className="bg-primary/5 text-primary text-xl font-bold">
                {getInitials(user?.name)}
              </AvatarFallback>
            </Avatar>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                <h1 className="text-2xl font-bold tracking-tight text-foreground">
                  {user?.name || "Usuario del Sistema"}
                </h1>
                <Badge
                  variant="secondary"
                  className="bg-primary/10 text-primary border-primary/10 font-medium capitalize"
                >
                  Usuario Autenticado
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground max-w-md">
                Consulta y gestiona la información de tu cuenta en la
                plataforma.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 bg-background border px-4 py-2.5 rounded-xl text-xs font-medium text-muted-foreground shadow-xs">
            <Calendar className="size-4 text-primary" />
            <span>Sesión activa: {currentDate}</span>
          </div>
        </div>
        <div className="absolute top-0 right-0 -mt-6 -mr-6 h-32 w-32 rounded-full bg-primary/2 blur-xl" />
      </div>

      {/* INFORMACIÓN DEL USUARIO */}
      <Card className="border-border/60 shadow-xs">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-2">
            <User className="size-5 text-primary" />
            <CardTitle className="text-base font-semibold">
              Información del Usuario
            </CardTitle>
          </div>
          <CardDescription>
            Datos de identidad registrados en la plataforma.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 p-3 rounded-lg border border-border/40 bg-muted/15">
              <Mail className="size-4 text-muted-foreground mt-0.5" />
              <div className="space-y-0.5">
                <span className="text-[10px] uppercase font-bold text-muted-foreground/80 tracking-wider">
                  Correo Electrónico
                </span>
                <p className="text-sm font-medium text-foreground truncate">
                  {user?.email || "No registrado"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg border border-border/40 bg-muted/15">
              <ShieldCheck className="size-4 text-muted-foreground mt-0.5" />
              <div className="space-y-0.5">
                <span className="text-[10px] uppercase font-bold text-muted-foreground/80 tracking-wider">
                  ID Único de Usuario
                </span>
                <p className="text-xs font-mono text-foreground tracking-tight truncate">
                  {user?.id || "N/A"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg border border-border/40 bg-muted/15">
              <IdCard className="size-4 text-muted-foreground mt-0.5" />
              <div className="space-y-0.5">
                <span className="text-[10px] uppercase font-bold text-muted-foreground/80 tracking-wider">
                  Tipo de Documento
                </span>
                <p className="text-sm font-medium text-foreground uppercase">
                  {user?.document_type || "Cédula de Ciudadanía"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg border border-border/40 bg-muted/15">
              <FileCheck2 className="size-4 text-muted-foreground mt-0.5" />
              <div className="space-y-0.5">
                <span className="text-[10px] uppercase font-bold text-muted-foreground/80 tracking-wider">
                  Número de Identificación
                </span>
                <p className="text-sm font-medium text-foreground font-mono">
                  {user?.document_number || "No digitalizado"}
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-3 items-start p-3.5 rounded-xl border border-amber-500/20 bg-amber-500/2 text-amber-800 dark:text-amber-300">
            <AlertCircle className="size-4 shrink-0 mt-0.5 text-amber-500" />
            <div className="text-xs space-y-1">
              <span className="font-semibold">Nota de Cumplimiento:</span>
              <p className="text-muted-foreground leading-relaxed">
                Tu usuario está configurado para estampar tu nombre e
                identificación en los documentos generados por la plataforma.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ESTADO DE LA CUENTA */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card className="border-border/60 shadow-xs bg-background">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground font-medium">
                Estado de la Cuenta
              </span>
              <p className="text-sm font-semibold text-green-600 dark:text-green-400 flex items-center gap-1.5 mt-1">
                <span className="h-2 w-2 rounded-full bg-green-500 inline-block animate-pulse" />
                Activa
              </p>
            </div>
            <div className="h-8 w-8 bg-green-500/5 text-green-600 flex items-center justify-center rounded-lg">
              <CheckCircle2 className="size-4" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60 shadow-xs bg-background">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground font-medium">
                Última Sesión
              </span>
              <p className="text-sm font-semibold text-foreground mt-1">
                {currentDate}
              </p>
            </div>
            <div className="h-8 w-8 bg-primary/5 text-primary flex items-center justify-center rounded-lg">
              <Calendar className="size-4" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}