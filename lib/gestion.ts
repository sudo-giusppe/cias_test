export type ModuleId = "resumen" | "rep" | "lca" | "riesgo" | "humanitaria" | "cumplimiento";

export type Stream = {
  name: string;
  short: string;
  target: number;
  collected: number;
  status: "Al día" | "En curso" | "En riesgo";
  tone: "success" | "warning" | "danger";
};

export const streams: Stream[] = [
  { name: "Envases y embalajes", short: "Envases", target: 2400, collected: 1986, status: "En curso", tone: "success" },
  { name: "Neumáticos", short: "Neumáticos", target: 640, collected: 512, status: "En curso", tone: "success" },
  { name: "RAEE", short: "RAEE", target: 310, collected: 198, status: "En riesgo", tone: "danger" },
  { name: "Pilas y baterías", short: "Pilas", target: 85, collected: 78, status: "Al día", tone: "success" },
  { name: "Aceites lubricantes", short: "Aceites", target: 190, collected: 171, status: "Al día", tone: "success" },
  { name: "Diarios y revistas", short: "Diarios", target: 120, collected: 96, status: "En curso", tone: "warning" },
];

export const monthly = [
  { month: "Ene", value: 141 },
  { month: "Feb", value: 168 },
  { month: "Mar", value: 205 },
  { month: "Abr", value: 196 },
  { month: "May", value: 239 },
  { month: "Jun", value: 262 },
  { month: "Jul", value: 289 },
  { month: "Ago", value: 312 },
  { month: "Sep", value: 338 },
  { month: "Oct", value: 303 },
  { month: "Nov", value: 361 },
  { month: "Dic", value: 227 },
];

export function pct(collected: number, target: number) {
  return Math.round((collected / target) * 1000) / 10;
}

export function formatNumber(value: number) {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
