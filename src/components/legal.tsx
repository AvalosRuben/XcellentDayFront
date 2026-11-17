import type { ReactNode } from "react";
import { AuthLayout } from "./auth-form";
import { Notice } from "./ui";

/** Página legal estática. El texto definitivo debe venir del responsable legal del proyecto. */
export function LegalPage({ title, secciones }: { title: string; secciones: { titulo: string; texto: ReactNode }[] }) {
  return (
    <AuthLayout bg="bg-canvas">
      <header className="flex flex-col gap-3 text-center">
        <h1 className="font-display text-4xl leading-[54px] font-semibold tracking-[-0.36px]">{title}</h1>
      </header>
      <Notice tone="warning">Texto provisional pendiente de revisión legal. No constituye el documento vigente.</Notice>
      <div className="flex flex-col gap-6 text-[15px] leading-relaxed text-black/80">
        {secciones.map((s) => (
          <section key={s.titulo} className="flex flex-col gap-2">
            <h2 className="font-display text-xl font-semibold text-black">{s.titulo}</h2>
            <p>{s.texto}</p>
          </section>
        ))}
      </div>
    </AuthLayout>
  );
}
