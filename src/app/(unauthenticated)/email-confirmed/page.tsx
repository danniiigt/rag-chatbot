"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

export default function EmailConfirmedPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-8 px-4">
      <Card className="w-full max-w-md border-none shadow-none">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto">
            <CheckCircle className="h-16 w-16 text-green-500" />
          </div>
          <CardTitle className="text-2xl font-semibold tracking-tighter">
            ¡Correo Verificado!
          </CardTitle>
          <CardDescription className="text-center">
            Tu correo ha sido verificado exitosamente. Ahora puedes iniciar
            sesión en tu cuenta.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button className="w-full" asChild>
            <Link href="/sign-in">Ir a Iniciar Sesión</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
