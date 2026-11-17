"use client";

// Falta endpoint: el backend aún no tiene una ruta para solicitar el restablecimiento de contraseña
// (p. ej. POST /api/auth/recuperar). Por ahora solo se muestra el estado de confirmación.

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { AuthField, AuthLayout } from "@/components/auth-form";
import { Notice } from "@/components/ui";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RecuperarForm() {
  const [correo, setCorreo] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [enviado, setEnviado] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!EMAIL.test(correo.trim())) {
      setError("Escribe un correo electrónico válido");
      return;
    }
    setError(undefined);
    setEnviado(true);
  }

  return (
    <AuthLayout bg="bg-white">
      <header className="flex flex-col gap-3 text-center">
        <h1 className="font-display text-4xl leading-[54px] font-semibold tracking-[-0.36px]">Recupera tu acceso</h1>
        <p className="text-[15px] tracking-[0.2px] text-black/60">
          {enviado ? "Revisa tu bandeja de entrada." : "Te ayudamos a restablecer tu contraseña."}
        </p>
      </header>

      {enviado ? (
        <div className="flex flex-col gap-5">
          <p className="text-center text-[15px] text-black/80">
            Si existe una cuenta con <span className="font-medium">{correo.trim()}</span>, recibirás instrucciones para crear una nueva contraseña.
          </p>
          <Notice tone="warning">
            El envío de correos aún no está disponible. Mientras tanto, pide al administrador de tu equipo que restablezca tu contraseña.
          </Notice>
          <Link href="/login" className="flex h-12 items-center justify-center bg-black text-[15px] font-medium tracking-[0.5px] text-white hover:bg-black/85">
            Volver a iniciar sesión
          </Link>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
          <AuthField label="Correo electrónico" type="email" autoComplete="email" placeholder="tu@email.com" value={correo} onChange={(e) => setCorreo(e.target.value)} error={error} autoFocus />
          <button disabled={!correo} className="mt-5 h-12 bg-black text-[15px] font-medium tracking-[0.5px] text-white hover:bg-black/85 disabled:bg-black/40">
            Enviar instrucciones
          </button>
        </form>
      )}

      <p className="text-center text-sm text-black/60">
        ¿La recordaste? <Link href="/login" className="text-base font-medium text-black">Inicia sesión</Link>
      </p>
    </AuthLayout>
  );
}
