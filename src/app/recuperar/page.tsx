import type { Metadata } from "next";
import RecuperarForm from "./recuperar-form";

export const metadata: Metadata = { title: "Recupera tu contraseña" };

export default function Page() {
  return <RecuperarForm />;
}
