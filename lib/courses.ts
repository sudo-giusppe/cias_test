export type CourseCategory =
  | "Ley REP"
  | "Ciclo de vida"
  | "Riesgo"
  | "Humanitaria"
  | "Compliance"
  | "Transversal";

export type CourseLevel = "Introductorio" | "Intermedio" | "Avanzado";

export type Course = {
  id: string;
  title: string;
  summary: string;
  category: CourseCategory;
  level: CourseLevel;
  hours: number;
  modality: "Online en vivo" | "Híbrido" | "Autogestionado";
  start: string;
  price: number;
  instructor: string;
  seats: number;
  featured?: boolean;
};

export const categories: Array<CourseCategory | "Todos"> = [
  "Todos",
  "Ley REP",
  "Ciclo de vida",
  "Riesgo",
  "Humanitaria",
  "Compliance",
  "Transversal",
];

export const featuredCourse: Course = {
  id: "economia-circular-clima-residuos",
  title: "Economía circular, cambio climático y gestión de residuos",
  summary:
    "Programa aplicado para diseñar estrategias circulares, medir la huella de carbono y gestionar residuos bajo la Ley REP, con herramientas para implementar desde el primer día.",
  category: "Transversal",
  level: "Intermedio",
  hours: 24,
  modality: "Online en vivo",
  start: "12 ago 2026",
  price: 320,
  instructor: "Equipo docente CIAS",
  seats: 30,
  featured: true,
};

export const courses: Course[] = [
  featuredCourse,
  {
    id: "rep-practica",
    title: "Ley REP en la práctica: obligaciones, metas y SIG",
    summary:
      "Interpreta el marco de la Ley 20.920 y diseña el sistema de gestión de envases, neumáticos y RAEE de tu organización.",
    category: "Ley REP",
    level: "Intermedio",
    hours: 8,
    modality: "Online en vivo",
    start: "12 ago 2026",
    price: 220,
    instructor: "Dra. Valentina Rojas",
    seats: 24,
    featured: true,
  },
  {
    id: "openlca",
    title: "Análisis de ciclo de vida con openLCA",
    summary:
      "Modela procesos, construye inventarios y calcula impactos ambientales con openLCA. Incluye estudio de caso aplicado.",
    category: "Ciclo de vida",
    level: "Avanzado",
    hours: 16,
    modality: "Híbrido",
    start: "19 ago 2026",
    price: 390,
    instructor: "Dr. César Sáez",
    seats: 18,
    featured: true,
  },
  {
    id: "economia-circular",
    title: "Economía circular para envases y embalajes",
    summary:
      "Ecodiseño, reciclabilidad y modelos de valorización para cumplir metas REP sin perder competitividad.",
    category: "Ley REP",
    level: "Intermedio",
    hours: 10,
    modality: "Online en vivo",
    start: "26 ago 2026",
    price: 240,
    instructor: "Mg. Paula Herrera",
    seats: 30,
  },
  {
    id: "huella-carbono",
    title: "Huella de carbono corporativa: ISO 14064",
    summary:
      "Cuantifica emisiones de alcance 1, 2 y 3, define límites organizacionales y prepara tu reporte verificable.",
    category: "Ciclo de vida",
    level: "Intermedio",
    hours: 12,
    modality: "Online en vivo",
    start: "02 sep 2026",
    price: 280,
    instructor: "Dr. Iván Franchi",
    seats: 26,
  },
  {
    id: "matriz-riesgo",
    title: "Matriz de riesgos ambientales y sociales",
    summary:
      "Aplica ISO 31000 para identificar, valorar y controlar riesgos. Construye una matriz de 5x5 con planes de mitigación.",
    category: "Riesgo",
    level: "Intermedio",
    hours: 6,
    modality: "Online en vivo",
    start: "09 sep 2026",
    price: 180,
    instructor: "Dra. Mariela Álvarez",
    seats: 32,
  },
  {
    id: "humanitaria",
    title: "Gestión humanitaria y respuesta ante desastres",
    summary:
      "Ciclo de emergencia, evaluación de necesidades, logística humanitaria y coordinación con actores territoriales.",
    category: "Humanitaria",
    level: "Introductorio",
    hours: 12,
    modality: "Híbrido",
    start: "16 sep 2026",
    price: 260,
    instructor: "Mg. Fernando Aragón",
    seats: 28,
  },
  {
    id: "compliance",
    title: "Compliance ambiental y auditoría interna",
    summary:
      "Diseña un programa de cumplimiento, prepara auditorías y gestiona hallazgos con evidencia trazable.",
    category: "Compliance",
    level: "Avanzado",
    hours: 8,
    modality: "Online en vivo",
    start: "23 sep 2026",
    price: 300,
    instructor: "Dr. Rodrigo Barraza",
    seats: 20,
  },
  {
    id: "restauracion",
    title: "Restauración ambiental de ecosistemas",
    summary:
      "Planificación, monitoreo y criterios de éxito para proyectos de restauración en contextos rurales y urbanos.",
    category: "Transversal",
    level: "Introductorio",
    hours: 8,
    modality: "Autogestionado",
    start: "Acceso inmediato",
    price: 150,
    instructor: "Dra. Yuridia Vega",
    seats: 999,
  },
  {
    id: "una-salud",
    title: "Una Salud: ambiente, territorio y bienestar",
    summary:
      "Marco One Health para leer riesgos sanitarios y ambientales de forma integrada en políticas locales.",
    category: "Transversal",
    level: "Introductorio",
    hours: 6,
    modality: "Online en vivo",
    start: "07 oct 2026",
    price: 160,
    instructor: "Dr. Alex Pimentel",
    seats: 40,
  },
];

export const categoryStyles: Record<CourseCategory, { chip: string; dot: string; bar: string }> = {
  "Ley REP": { chip: "bg-[#e4efdf] text-[#2d5f34]", dot: "bg-[#4a8b52]", bar: "bg-[#4a8b52]" },
  "Ciclo de vida": { chip: "bg-[#dcecf1] text-[#1f6a85]", dot: "bg-[#0fa9d3]", bar: "bg-[#0fa9d3]" },
  Riesgo: { chip: "bg-[#fae6cf] text-[#8a4b24]", dot: "bg-[#e07a32]", bar: "bg-[#e07a32]" },
  Humanitaria: { chip: "bg-[#f8dedb] text-[#9c3327]", dot: "bg-[#d94b3d]", bar: "bg-[#d94b3d]" },
  Compliance: { chip: "bg-[#f7edc9] text-[#7a5a12]", dot: "bg-[#d9a92e]", bar: "bg-[#d9a92e]" },
  Transversal: { chip: "bg-cream text-ink-soft", dot: "bg-moss", bar: "bg-moss" },
};

export const learningPaths = [
  {
    title: "Ruta REP",
    tag: "Especialización",
    description:
      "De la obligación legal a la operación: marco REP, economía circular y trazabilidad de productos prioritarios.",
    courses: ["Ley REP en la práctica", "Economía circular para envases", "Compliance ambiental"],
    hours: 26,
    level: "Intermedio",
    price: 620,
  },
  {
    title: "Ruta ACV & carbono",
    tag: "Técnica",
    description:
      "Modelamiento en openLCA, inventarios de ciclo de vida y huella corporativa bajo ISO 14064.",
    courses: ["Análisis de ciclo de vida con openLCA", "Huella de carbono corporativa"],
    hours: 28,
    level: "Avanzado",
    price: 590,
  },
  {
    title: "Ruta resiliencia",
    tag: "Territorio",
    description:
      "Riesgo, respuesta humanitaria y restauración para equipos que operan en contextos de crisis.",
    courses: ["Matriz de riesgos ambientales", "Gestión humanitaria", "Restauración ambiental"],
    hours: 26,
    level: "Introductorio",
    price: 520,
  },
];
