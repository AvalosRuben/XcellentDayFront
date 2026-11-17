import type { Metadata } from "next";
import { LegalPage } from "@/components/legal";

export const metadata: Metadata = { title: "Términos y Condiciones" };

export default function Page() {
  return (
    <LegalPage
      title="Términos y Condiciones"
      secciones={[
        {
          titulo: "1. Aceptación",
          texto: "Al crear una cuenta o usar Xcellent Day aceptas estos Términos y Condiciones. Si no estás de acuerdo con ellos, no uses la plataforma.",
        },
        {
          titulo: "2. Descripción del servicio",
          texto: "Xcellent Day es una herramienta para wedding planners que permite organizar eventos, parejas, invitados, proveedores, presupuestos, pagos y tareas en un solo lugar.",
        },
        {
          titulo: "3. Cuentas de usuario",
          texto: "Eres responsable de la veracidad de los datos de tu cuenta y de mantener la confidencialidad de tu contraseña. Avísanos de inmediato si detectas un acceso no autorizado. Podemos suspender cuentas que incumplan estos términos.",
        },
        {
          titulo: "4. Información de terceros",
          texto: "Al registrar datos de parejas, invitados o proveedores, declaras que cuentas con su autorización para hacerlo y que los usarás solo para organizar el evento correspondiente.",
        },
        {
          titulo: "5. Pagos registrados",
          texto: "Los pagos que se registran en la plataforma sirven para dar seguimiento al presupuesto de cada evento. Xcellent Day no procesa cobros ni transfiere dinero entre las partes.",
        },
        {
          titulo: "6. Uso aceptable",
          texto: "No uses la plataforma para fines ilícitos, para enviar contenido ofensivo o para intentar acceder a información de otras cuentas.",
        },
        {
          titulo: "7. Disponibilidad y responsabilidad",
          texto: "Trabajamos para que el servicio esté disponible y sea confiable, pero se ofrece «tal cual». No somos responsables por acuerdos entre planners, parejas y proveedores.",
        },
        {
          titulo: "8. Cambios a estos términos",
          texto: "Podemos actualizar estos términos. Te avisaremos de los cambios importantes dentro de la plataforma; seguir usándola implica que los aceptas.",
        },
        {
          titulo: "9. Legislación aplicable",
          texto: "Estos términos se rigen por las leyes de los Estados Unidos Mexicanos.",
        },
      ]}
    />
  );
}
