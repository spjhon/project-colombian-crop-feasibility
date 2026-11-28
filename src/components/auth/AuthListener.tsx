"use client";

import { useEffect, Suspense } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { AuthChangeEvent, Session } from "@supabase/supabase-js";

interface AuthListenerProps {
  children: React.ReactNode;
}

// Subcomponente interno que desenvuelve la promesa con use()
function AuthListenerContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  // Desenvolvemos la promesa dentro del boundary aislado


  useEffect(() => {
    const supabase = createSupabaseBrowserClient();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (event: AuthChangeEvent, session: Session | null) => {
        

        if (event === "SIGNED_OUT") {
          router.push(`/auth`);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, [router]);

  return <>{children}</>;
}

// Componente principal exported
export default function AuthListener({children }: AuthListenerProps) {
  return (
    <Suspense fallback={null}>
      <AuthListenerContent>
        {children}
      </AuthListenerContent>
    </Suspense>
  );
}