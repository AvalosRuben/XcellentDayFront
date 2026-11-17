import type { Metadata } from "next";
import { LegalPage } from "@/components/legal";

export const metadata: Metadata = { title: "Política de Privacidad" };

export default function Page() {
  return (
    <LegalPage
      title="Política de Privacidad"
      secciones={[
        { titulo: "Datos que recopilamos", texto: "Pendiente: datos de planners, parejas, invitados y proveedores que guarda la plataforma." },
        { titulo: "Uso de los datos", texto: "Pendiente: finalidades del tratamiento." },
        { titulo: "Derechos ARCO", texto: "Pendiente: cómo ejercer los derechos de acceso, rectificación, cancelación y oposición." },
        { titulo: "Contacto", texto: "Pendiente: datos de contacto del responsable." },
      ]}
    />
  );
}
