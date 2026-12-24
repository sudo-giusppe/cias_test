"use client";

import {
  AlertTriangle,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Download,
  FileCheck2,
  Leaf,
  Package,
  Plus,
  Recycle,
  ShieldAlert,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import type { ModuleId, Stream } from "@/lib/gestion";
import { monthly, pct, streams } from "@/lib/gestion";
import {
  Card,
  CardHeader,
  GhostButton,
  Kpi,
  PageHeader,
  Pill,
  PrimaryButton,
  Progress,
  useDemoNotify,
} from "@/components/gestion/ui";

const tasks = [
  { title: "Cerrar reporte anual SIG", area: "Cumplimiento", due: "12 dic", priority: "Alta" },
  { title: "Validar manifiesto de residuos peligrosos", area: "Operaciones", due: "09 dic", priority: "Alta" },
  { title: "Actualizar matriz de riesgo trimestral", area: "Riesgo", due: "18 dic", priority: "Media" },
  { title: "Renovar certificación ISO 14001", area: "Sistema", due: "20 ene", priority: "Media" },
];

const alerts = [
  {
    tone: "danger" as const,
    title: "RAEE 26 puntos bajo la meta",
    detail: "Faltan 112 t para cerrar la brecha anual.",
    action: "Revisar plan",
  },
  {
    tone: "warning" as const,
    title: "Evidencia pendiente en 3 obligaciones",
    detail: "Manifiestos de octubre sin cargar en el repositorio.",
    action: "Cargar",
  },
  {
    tone: "info" as const,
    title: "Auditoría interna en 12 días",
    detail: "ISO 14001 · revisión de documentación y sitios.",
    action: "Preparar",
  },
];

const milestones = [
  { day: "05", month: "DIC", label: "Comité de sostenibilidad" },
  { day: "12", month: "DIC", label: "Cierre reporte SIG" },
  { day: "20", month: "ENE", label: "Verificación REP 2026" },
];

const moduleStatus: Array<{ id: ModuleId; label: string; value: number }> = [
  { id: "rep", label: "Cumplimiento REP", value: 81 },
  { id: "lca", label: "Ciclo de vida", value: 71 },
  { id: "riesgo", label: "Matriz de riesgo", value: 78 },
  { id: "cumplimiento", label: "Marco normativo", value: 94 },
];

const streamTone: Record<Stream["tone"], "success" | "warning" | "danger"> = {
  success: "success",
  warning: "warning",
  danger: "danger",
};

export function ResumenModule({ onNavigate }: { onNavigate: (id: ModuleId) => void }) {
  const notify = useDemoNotify();
  const maxMonthly = Math.max(...monthly.map((item) => item.value));

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Sistema de gestión sustentable"
        title="Panel de control"
        description="Municipalidad de Viña del Mar · Plan de gestión 2026. Datos consolidados al 30 de noviembre."
        actions={
          <>
            <GhostButton icon={Download}>Exportar reporte</GhostButton>
            <PrimaryButton icon={Plus}>Nuevo registro</PrimaryButton>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi
          label="Cumplimiento REP"
          value="81"
          unit="%"
          hint="Meta global ponderada"
          trend="+4,2 pts"
          tone="success"
          icon={Recycle}
        />
        <Kpi
          label="Toneladas valorizadas"
          value="3.041"
          unit="t"
          hint="Acumulado del año"
          trend="+12%"
          tone="success"
          icon={Package}
        />
        <Kpi
          label="Riesgo residual"
          value="4,2"
          unit="/ 10"
          hint="18 riesgos identificados"
          trend="-0,8"
          tone="warning"
          icon={ShieldAlert}
        />
        <Kpi
          label="Obligaciones al día"
          value="18"
          unit="/ 21"
          hint="3 con evidencia pendiente"
          trend="85,7%"
          tone="info"
          icon={FileCheck2}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="min-w-0 space-y-4 xl:col-span-2">
          <Card>
            <CardHeader
              title="Valorización mensual"
              subtitle="Toneladas declaradas por flujo prioritario · 2026"
              action={
                <div className="flex items-center gap-3 text-2xs text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-2 rounded-sm bg-forest" /> 2026
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-2 rounded-sm bg-app-chart-meta" /> Meta
                  </span>
                </div>
              }
            />
            <div className="px-5 pt-5 pb-4">
              <div className="flex items-center gap-2 text-2xs text-muted">
                <TrendingUp className="size-3.5 text-status-success-bar" />
                <span className="font-semibold text-status-success">+12%</span> vs. 2025 · 3.041 t
                valorizadas
              </div>

              <div className="relative mt-6 flex h-40 items-end gap-1.5 sm:gap-2.5">
                <div className="pointer-events-none absolute inset-x-0 top-0 border-t border-dashed border-app-chart-line" />
                <div className="pointer-events-none absolute inset-x-0 top-1/2 border-t border-dashed border-app-track" />
                {monthly.map((item, index) => {
                  const isLatest = index === monthly.length - 2;
                  return (
                    <div key={item.month} className="group relative flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                      <span className="pointer-events-none absolute -top-5 hidden text-2xs font-semibold text-ink group-hover:block">
                        {item.value} t
                      </span>
                      <div
                        className={`w-full rounded-t-[3px] transition-colors ${
                          isLatest ? "bg-forest" : "bg-app-chart-soft group-hover:bg-moss"
                        }`}
                        style={{ height: `${Math.round((item.value / maxMonthly) * 100)}%` }}
                        title={`${item.month}: ${item.value} t`}
                      />
                      <span className="text-2xs text-muted">{item.month}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader
              title="Avance por flujo prioritario"
              subtitle="Progreso contra meta anual"
              action={
                <button
                  type="button"
                  onClick={() => onNavigate("rep")}
                  className="inline-flex items-center gap-1 text-2xs font-semibold text-moss hover:underline"
                >
                  Ver módulo REP <ArrowRight className="size-3" />
                </button>
              }
            />
            <div className="divide-y divide-app-line-subtle">
              {streams.slice(0, 4).map((stream) => {
                const value = pct(stream.collected, stream.target);
                return (
                  <div key={stream.name} className="grid grid-cols-[1fr_auto] items-center gap-4 px-5 py-3.5">
                    <div className="min-w-0">
                      <div className="flex items-center justify-between gap-3">
                        <p className="truncate text-xs font-medium text-ink">{stream.name}</p>
                        <span className="shrink-0 text-2xs font-semibold text-ink">{value}%</span>
                      </div>
                      <div className="mt-2 flex items-center gap-3">
                        <Progress value={value} tone={streamTone[stream.tone]} />
                        <span className="shrink-0 text-2xs tabular-nums text-muted">
                          {stream.collected.toLocaleString("es-CL")} / {stream.target.toLocaleString("es-CL")} t
                        </span>
                      </div>
                    </div>
                    <Pill tone={streamTone[stream.tone]}>{stream.status}</Pill>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card>
            <CardHeader
              title="Tareas críticas"
              subtitle="Semana del 30 de noviembre"
              action={<GhostButton>Ver todas</GhostButton>}
            />
            <ul className="divide-y divide-app-line-subtle">
              {tasks.map((task) => (
                <li key={task.title} className="flex items-center gap-3 px-5 py-3">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full border border-app-control text-transparent">
                    <CheckCircle2 className="size-3" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium text-ink">{task.title}</p>
                    <p className="mt-0.5 text-2xs text-muted">{task.area}</p>
                  </div>
                  <span className="text-2xs tabular-nums text-muted">{task.due}</span>
                  <Pill tone={task.priority === "Alta" ? "danger" : "neutral"} dot={false}>
                    {task.priority}
                  </Pill>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="min-w-0 space-y-4">
          <Card>
            <CardHeader
              title="Alertas"
              subtitle="3 requieren atención"
              action={<span className="grid size-5 place-items-center rounded-full bg-status-danger-bg text-2xs font-bold text-status-danger">3</span>}
            />
            <ul className="divide-y divide-app-line-subtle">
              {alerts.map((alert) => (
                <li key={alert.title} className="px-5 py-4">
                  <div className="flex gap-3">
                    <span
                      className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg ${
                        alert.tone === "danger"
                          ? "bg-status-danger-bg text-status-danger"
                          : alert.tone === "warning"
                            ? "bg-status-warning-bg text-status-warning"
                            : "bg-status-info-bg text-status-info"
                      }`}
                    >
                      {alert.tone === "info" ? (
                        <CalendarDays className="size-3.5" />
                      ) : (
                        <AlertTriangle className="size-3.5" />
                      )}
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-ink">{alert.title}</p>
                      <p className="mt-1 text-2xs leading-relaxed text-muted">{alert.detail}</p>
                      <button
                        type="button"
                        onClick={() => notify(alert.action)}
                        className="mt-2 cursor-pointer text-2xs font-semibold text-moss hover:underline"
                      >
                        {alert.action}
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <CardHeader title="Próximos hitos" subtitle="Diciembre 2026" />
            <ul className="px-5 py-2">
              {milestones.map((item, index) => (
                <li key={item.label} className="flex items-center gap-3 border-b border-app-line-subtle py-3 last:border-0">
                  <div className="flex w-10 shrink-0 flex-col items-center rounded-lg bg-app-surface-muted py-1.5">
                    <span className="font-display text-base leading-none font-semibold text-ink">{item.day}</span>
                    <span className="mt-0.5 text-2xs font-semibold tracking-wide text-muted">{item.month}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-2xs font-medium text-ink">{item.label}</p>
                    <p className="mt-0.5 text-2xs text-muted">
                      {index === 0 ? "Presencial · Sala de concejo" : index === 1 ? "Cierre de período" : "Auditoría externa"}
                    </p>
                  </div>
                  <ArrowRight className="size-3.5 text-app-line-strong" />
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <CardHeader title="Estado del sistema" subtitle="Madurez global 94%" />
            <div className="space-y-4 px-5 py-4">
              {moduleStatus.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="group block w-full text-left"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xs font-medium text-ink-soft group-hover:text-ink">
                      {item.label}
                    </span>
                    <span className="text-2xs font-semibold text-ink">{item.value}%</span>
                  </div>
                  <div className="mt-1.5">
                    <Progress value={item.value} tone={item.value >= 80 ? "success" : "warning"} height="h-1" />
                  </div>
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 border-t border-app-line-soft px-5 py-3 text-2xs text-muted">
              <Leaf className="size-3 text-status-success-bar" />
              Actualizado hace 12 min · fuente SIG
            </div>
          </Card>

          <div className="flex items-start gap-2.5 rounded-xl border border-app-control bg-app-surface-muted px-4 py-3 text-2xs leading-relaxed text-ink-soft">
            <TrendingDown className="mt-0.5 size-3.5 shrink-0 text-moss" />
            <p>
              El riesgo residual bajó 0,8 puntos tras cerrar 6 controles del plan de mitigación.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
