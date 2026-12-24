import { notFound } from "next/navigation";
import { showDevelopmentSections } from "@/lib/features";
import CursosContent from "./page-content";

export { metadata } from "./page-content";

export default function CursosPage() {
  // Sección en desarrollo: solo visible en desarrollo y previews de Vercel.
  if (!showDevelopmentSections) notFound();

  return <CursosContent />;
}
