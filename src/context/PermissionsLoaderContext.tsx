"use client";


import { UserContextDataType } from "@/types/internal_types";
import { createContext, ReactNode, use } from "react";

interface PermissionsContextType {
  PermissionsContextValue: {
    user: UserContextDataType;
  };
}

interface PermissionsLoaderContextProps {
  userPromise: Promise<UserContextDataType>;
  children: ReactNode;
}

/**Creacion del context con el tipado de que es lo que devuelve y deja listo en el contexto */
export const PermissionsContext = createContext<PermissionsContextType | null>(null);

/**
 *
 * @param param0 Entran las tres promesas que se crean desde el layout y los children que no se van a renderizar sino hasta que se resuelvan las promesas
 * @returns Retorna el provider del context que se creo aqui para que los componentes cliente que esten en children tengan acceso al context PermissionsContextValue
 */
export default function PermissionsLoaderContext({
  userPromise,
  children,
}: PermissionsLoaderContextProps) {
  
  const user = use(userPromise);
  

  const PermissionsContextValue = {
    user: user,
  };

  return (
    <PermissionsContext.Provider value={{ PermissionsContextValue }}>
      {children}
    </PermissionsContext.Provider>
  );
}
