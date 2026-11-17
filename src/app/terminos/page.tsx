import type { Metadata } from "next";
import { LegalPage } from "@/components/legal";

export const metadata: Metadata = { title: "Términos y Condiciones" };

export default function Page() {
  return (
    <LegalPage
      title="Términos y Condiciones"
      secciones={[
        { titulo: "Uso del servicio", texto: "Pendiente: condiciones de uso de Xcellent Day para wedding planners." },
        { titulo: "Cuentas", texto: "Pendiente: responsabilidades sobre la cuenta y las credenciales de acceso." },
        { titulo: "Pagos", texto: "Pendiente: alcance de los pagos registrados en la plataforma." },
        { titulo: "Contacto", texto: "Pendiente: datos de contacto del responsable." },
      ]}
    />
  );
}
