import type { Metadata } from "next";
import { GestionApp } from "@/components/gestion/gestion-app";

export const metadata: Metadata = {
  title: "Software de gestión sustentable",
  description:
    "Demo del sistema de gestión sustentable: cumplimiento Ley REP, análisis de ciclo de vida con openLCA, matriz de riesgo, gestión humanitaria y compliance.",
};

export default function GestionPage() {
  return <GestionApp />;
}
