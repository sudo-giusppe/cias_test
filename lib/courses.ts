export type Course = {
  id: string;
  title: string;
  summary: string;
  level: "Introductorio" | "Intermedio" | "Avanzado";
  hours: number;
  modality: "Online en vivo" | "Híbrido" | "Autogestionado";
  start: string;
  price: number;
  instructor: string;
  seats: number;
};

export const featuredCourse: Course = {
  id: "economia-circular-clima-residuos",
  title: "Economía circular, cambio climático y gestión de residuos",
  summary:
    "Programa aplicado para diseñar estrategias circulares, medir la huella de carbono y gestionar residuos bajo la Ley REP, con herramientas para implementar desde el primer día.",
  level: "Intermedio",
  hours: 24,
  modality: "Online en vivo",
  start: "12 ago 2026",
  price: 320,
  instructor: "Equipo docente CIAS",
  seats: 30,
};
