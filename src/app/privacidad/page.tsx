import type { Metadata } from "next";
import { LegalPage } from "@/components/legal";

export const metadata: Metadata = { title: "Política de Privacidad" };

export default function Page() {
  return (
    <LegalPage
      title="Política de Privacidad"
      secciones={[
        {
          titulo: "1. Responsable",
          texto: "Xcellent Day es responsable del tratamiento de los datos personales que se recaban a través de la plataforma, conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.",
        },
        {
          titulo: "2. Datos que recabamos",
          texto: "De los wedding planners: nombre completo, correo electrónico y contraseña cifrada. De las parejas, invitados y proveedores que registra cada planner: nombres, correo electrónico, teléfono y datos del evento (fecha, lugar, mesa, presupuesto y pagos).",
        },
        {
          titulo: "3. Finalidades",
          texto: "Usamos los datos para dar acceso a tu cuenta, organizar y dar seguimiento a los eventos, generar recordatorios de pagos y tareas, y mejorar el servicio. No vendemos ni rentamos datos personales.",
        },
        {
          titulo: "4. Transferencias",
          texto: "Solo compartimos datos con proveedores de infraestructura que nos ayudan a operar la plataforma, bajo obligaciones de confidencialidad, o cuando una autoridad competente lo requiera.",
        },
        {
          titulo: "5. Seguridad",
          texto: "Las contraseñas se guardan cifradas y las sesiones caducan. Aplicamos medidas administrativas, técnicas y físicas razonables para proteger la información.",
        },
        {
          titulo: "6. Derechos ARCO",
          texto: "Puedes solicitar el acceso, rectificación, cancelación u oposición al tratamiento de tus datos, así como revocar tu consentimiento, escribiendo al contacto de privacidad de Xcellent Day. Responderemos en los plazos que marca la ley.",
        },
        {
          titulo: "7. Cambios a esta política",
          texto: "Cualquier cambio a esta política se publicará en esta página y, si es relevante, te lo notificaremos dentro de la plataforma.",
        },
      ]}
    />
  );
}
