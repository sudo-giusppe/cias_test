"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Download,
  Plus,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Target,
  Users,
} from "lucide-react";
import {
  Card,
  CardHeader,
  GhostButton,
  Kpi,
  PageHeader,
  Pill,
  PrimaryButton,
  Progress,
  type Tone,
  useDemoNotify,
} from "@/components/gestion/ui";

type Level = "Crítico" | "Alto" | "Medio" | "Bajo";

type Risk = {
  id: string;
  name: string;
  category: "Ambiental" | "Social" | "Cumplimiento" | "Operacional";
  probability: number;
  impact: number;
  control: string;
  owner: string;
  residual: number;
};

const risks: Risk[] = [
  { id: "R-01", name: "Incumplimiento de meta RAEE", category: "Cumplimiento", probability: 4, impact: 5, control: "Plan de recolección urgente", owner: "C. Méndez", residual: 12 },
  { id: "R-02", name: "Derrame en bodega de residuos peligrosos", category: "Ambiental", probability: 3, impact: 4, control: "Bandejas + protocolo de respuesta", owner: "J. Silva", residual: 6 },
  { id: "R-03", name: "Falla de proveedor de valorización", category: "Operacional", probability: 3, impact: 4, control: "Contrato de respaldo regional", owner: "P. Soto", residual: 8 },
  { id: "R-04", name: "Datos REP incompletos o inconsistentes", category: "Cumplimiento", probability: 4, impact: 3, control: "Validación doble y conciliación", owner: "C. Méndez", residual: 6 },
  { id: "R-05", name: "Incendio en planta de acopio", category: "Ambiental", probability: 2, impact: 5, control: "Simulacro, extintores y seguros", owner: "J. Silva", residual: 4 },
  { id: "R-06", name: "Cambio normativo sin actualización", category: "Cumplimiento", probability: 2, impact: 3, control: "Vigilancia normativa mensual", owner: "A. Rivas", residual: 3 },
  { id: "R-07", name: "Baja participación ciudadana", category: "Social", probability: 3, impact: 2, control: "Campaña territorial y alianzas", owner: "M. Lagos", residual: 3 },
  { id: "R-08", name: "Rotación de personal clave", category: "Social", probability: 2, impact: 2, control: "Documentación cruzada de procesos", owner: "A. Rivas", residual: 2 },
];

function levelOf(score: number): Level {
  if (score >= 15) return "Crítico";
  if (score >= 10) return "Alto";
  if (score >= 5) return "Medio";
  return "Bajo";
}

const levelTone: Record<Level, Tone> = {
  Crítico: "danger",
  Alto: "warning",
  Medio: "info",
  Bajo: "success",
};

const levelOrder: Array<Level | "Todos"> = ["Todos", "Crítico", "Alto", "Medio", "Bajo"];

function cellClass(score: number) {
  if (score >= 15) return "bg-risk-critical-bg border-risk-critical-border";
  if (score >= 10) return "bg-risk-high-bg border-risk-high-border";
  if (score >= 5) return "bg-risk-medium-bg border-risk-medium-border";
  return "bg-risk-low-bg border-risk-low-border";
}

export function RiesgoModule() {
  const notify = useDemoNotify();
  const [filter, setFilter] = useState<Level | "Todos">("Todos");

  const filtered = useMemo(
    () => risks.filter((risk) => filter === "Todos" || levelOf(risk.probability * risk.impact) === filter),
    [filter],
  );

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="ISO 31000 · Gestión basada en riesgo"
        title="Matriz de riesgo ambiental y social"
        description="Identificación, valoración y tratamiento de riesgos del sistema de gestión. Evaluación al cierre del cuarto trimestre."
        actions={
          <>
            <GhostButton icon={Download}>Exportar matriz</GhostButton>
            <PrimaryButton icon={Plus}>Nuevo riesgo</PrimaryButton>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi label="Riesgos identificados" value="18" hint="8 activos en seguimiento" tone="neutral" icon={ShieldAlert} />
        <Kpi label="Riesgos críticos" value="3" hint="Requieren plan inmediato" trend="+1" tone="danger" icon={Target} />
        <Kpi label="Controles activos" value="42" hint="Verificados este trimestre" tone="success" icon={ShieldCheck} />
        <Kpi label="Riesgo residual" value="4,2" unit="/ 10" hint="Promedio ponderado" trend="-0,8" tone="warning" icon={SlidersHorizontal} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_1.15fr]">
        <Card className="min-w-0">
          <CardHeader
            title="Mapa de calor 5 × 5"
            subtitle="Probabilidad vs. impacto inherente"
            action={<Pill tone="danger" dot={false}>Riesgo inherente</Pill>}
          />
          <div className="px-5 py-5">
            <div className="flex gap-2">
              <div className="flex w-4 shrink-0 items-center justify-center">
                <span className="text-2xs font-semibold tracking-[0.12em] text-muted uppercase [writing-mode:vertical-rl] [transform:rotate(180deg)]">
                  Impacto
                </span>
              </div>

              <div className="flex-1">
                <div className="grid grid-cols-[1.1rem_repeat(5,minmax(0,1fr))] gap-1">
                  {[5, 4, 3, 2, 1].map((impact) => (
                    <div key={impact} className="contents">
                      <span className="flex items-center justify-center text-2xs text-muted">{impact}</span>
                      {[1, 2, 3, 4, 5].map((probability) => {
                        const score = impact * probability;
                        const cellRisks = risks.filter(
                          (risk) => risk.probability === probability && risk.impact === impact,
                        );
                        return (
                          <div
                            key={probability}
                            className={`relative min-h-[3.1rem] rounded-md border p-1 ${cellClass(score)}`}
                            title={`Probabilidad ${probability} · Impacto ${impact} · Puntaje ${score}`}
                          >
                            <span className="absolute top-0.5 right-1 text-2xs font-semibold text-ink/30">
                              {score}
                            </span>
                            <div className="mt-1.5 flex flex-wrap gap-0.5">
                              {cellRisks.map((risk) => (
                                <button
                                  key={risk.id}
                                  type="button"
                                  title={`${risk.id} · ${risk.name}`}
                                  onClick={() => notify(`Detalle de riesgo ${risk.id}`)}
                                  className={`rounded px-1 py-0.5 text-2xs font-bold shadow-sm ${
                                    score >= 15
                                      ? "bg-status-danger-bar text-white"
                                      : score >= 10
                                        ? "bg-status-warning-bar text-white"
                                        : "bg-white/90 text-ink"
                                  }`}
                                >
                                  {risk.id.replace("R-", "")}
                                </button>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>

                <div className="mt-1 grid grid-cols-[1.1rem_repeat(5,minmax(0,1fr))] gap-1">
                  <span />
                  {[1, 2, 3, 4, 5].map((probability) => (
                    <span key={probability} className="text-center text-2xs text-muted">{probability}</span>
                  ))}
                </div>
                <div className="mt-2 grid grid-cols-[1.1rem_repeat(5,minmax(0,1fr))] gap-1">
                  <span />
                  <span className="col-span-5 text-center text-2xs font-semibold tracking-[0.12em] text-muted uppercase">
                    Probabilidad
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-app-line-soft pt-4 text-2xs text-muted">
              {[
                { label: "Bajo 1–4", color: "bg-risk-low-bg border-risk-low-border" },
                { label: "Medio 5–9", color: "bg-risk-medium-bg border-risk-medium-border" },
                { label: "Alto 10–14", color: "bg-risk-high-bg border-risk-high-border" },
                { label: "Crítico 15–25", color: "bg-risk-critical-bg border-risk-critical-border" },
              ].map((item) => (
                <span key={item.label} className="inline-flex items-center gap-1.5">
                  <span className={`size-2.5 rounded-sm border ${item.color}`} />
                  {item.label}
                </span>
              ))}
            </div>
          </div>
        </Card>

        <div className="min-w-0 space-y-4">
          <Card>
            <CardHeader
              title="Distribución por categoría"
              subtitle="18 riesgos registrados"
              action={<GhostButton icon={SlidersHorizontal}>Configurar</GhostButton>}
            />
            <div className="space-y-4 px-5 py-5">
              {[
                { label: "Ambiental", value: 7, total: 18, tone: "success" as Tone },
                { label: "Cumplimiento", value: 5, total: 18, tone: "warning" as Tone },
                { label: "Social", value: 4, total: 18, tone: "info" as Tone },
                { label: "Operacional", value: 2, total: 18, tone: "danger" as Tone },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between text-2xs">
                    <span className="text-ink-soft">{item.label}</span>
                    <span className="font-semibold text-ink">{item.value}</span>
                  </div>
                  <div className="mt-1.5">
                    <Progress value={(item.value / item.total) * 100} tone={item.tone} height="h-1.5" />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <CardHeader title="Plan de tratamiento" subtitle="Cierre 31 dic 2026" action={<Pill tone="success">72%</Pill>} />
            <ul className="divide-y divide-app-line-subtle">
              {[
                { label: "Plan de recolección RAEE", value: 45, state: "En riesgo" },
                { label: "Protocolo de derrames", value: 90, state: "En curso" },
                { label: "Contrato de respaldo", value: 100, state: "Completado" },
                { label: "Campaña ciudadana", value: 60, state: "En curso" },
              ].map((item) => (
                <li key={item.label} className="flex items-center gap-3 px-5 py-2.5">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-2xs text-ink-soft">{item.label}</span>
                      <span className="text-2xs font-semibold text-ink">{item.value}%</span>
                    </div>
                    <div className="mt-1">
                      <Progress
                        value={item.value}
                        tone={item.state === "En riesgo" ? "danger" : item.state === "Completado" ? "success" : "warning"}
                        height="h-1"
                      />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader
          title="Registro de riesgos"
          subtitle="Mostrando 8 de 18 riesgos · ordenado por puntaje"
          action={
            <div className="flex flex-wrap gap-1">
              {levelOrder.map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setFilter(level)}
                  className={`rounded-full px-2.5 py-1 text-2xs font-semibold transition-colors ${
                    filter === level ? "bg-forest text-paper" : "bg-app-bg text-muted hover:text-ink"
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          }
        />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left">
            <thead>
              <tr className="border-b border-app-line-soft text-2xs font-semibold tracking-[0.1em] text-muted uppercase">
                <th className="px-5 py-2.5 font-semibold">ID</th>
                <th className="px-3 py-2.5 font-semibold">Riesgo</th>
                <th className="px-3 py-2.5 font-semibold">Categoría</th>
                <th className="px-3 py-2.5 text-center font-semibold">P</th>
                <th className="px-3 py-2.5 text-center font-semibold">I</th>
                <th className="px-3 py-2.5 text-center font-semibold">Puntaje</th>
                <th className="px-3 py-2.5 font-semibold">Control</th>
                <th className="px-3 py-2.5 font-semibold">Responsable</th>
                <th className="px-5 py-2.5 text-right font-semibold">Nivel</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-app-line-subtle">
              {filtered.map((risk) => {
                const score = risk.probability * risk.impact;
                const level = levelOf(score);
                return (
                  <tr key={risk.id} className="transition-colors hover:bg-app-surface">
                    <td className="px-5 py-3 text-2xs font-semibold whitespace-nowrap text-muted">{risk.id}</td>
                    <td className="max-w-[15rem] px-3 py-3 text-2xs font-medium text-ink">{risk.name}</td>
                    <td className="px-3 py-3 text-2xs text-muted">{risk.category}</td>
                    <td className="px-3 py-3 text-center text-2xs tabular-nums text-ink-soft">{risk.probability}</td>
                    <td className="px-3 py-3 text-center text-2xs tabular-nums text-ink-soft">{risk.impact}</td>
                    <td className="px-3 py-3 text-center">
                      <span className="text-2xs font-bold tabular-nums text-ink">{score}</span>
                    </td>
                    <td className="max-w-[13rem] truncate px-3 py-3 text-2xs text-muted">{risk.control}</td>
                    <td className="px-3 py-3 text-2xs text-ink-soft">{risk.owner}</td>
                    <td className="px-5 py-3 text-right">
                      <Pill tone={levelTone[level]}>{level}</Pill>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col gap-2 border-t border-app-line-soft px-5 py-3 text-2xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <span className="inline-flex items-center gap-1.5">
            <Users className="size-3.5 text-app-accent" />
            Revisión trimestral · próxima sesión 18 dic 2026
          </span>
          <button
            type="button"
            onClick={() => notify("Historial de cambios")}
            className="inline-flex cursor-pointer items-center gap-1 font-semibold text-moss hover:underline"
          >
            Ver historial de cambios <ArrowUpRight className="size-3" />
          </button>
        </div>
      </Card>
    </div>
  );
}
