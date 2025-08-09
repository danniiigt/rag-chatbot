import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">
            Hospital Automatizado
          </h1>
          <p className="text-xl text-muted-foreground">
            Sistema de gestión hospitalaria automatizado con inteligencia
            artificial
          </p>
        </div>

        <div className="flex gap-4 justify-center">
          <Button asChild>
            <Link href="/sign-in">Iniciar Sesión</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/sign-up">Crear Cuenta</Link>
          </Button>
        </div>

        <div className="pt-8 border-t">
          <p className="text-sm text-muted-foreground">
            Bienvenido al sistema de Hospital Automatizado. Inicia sesión o crea
            una cuenta para acceder a todas las funcionalidades.
          </p>
        </div>
      </div>
    </div>
  );
}
