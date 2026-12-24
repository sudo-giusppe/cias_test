import { notFound } from "next/navigation";
import { showDevelopmentSections } from "@/lib/features";
import GestionContent from "./page-content";

export { metadata } from "./page-content";

export default function GestionPage() {
  // Sección en desarrollo: solo visible en desarrollo y previews de Vercel.
  if (!showDevelopmentSections) notFound();

  return <GestionContent />;
}
