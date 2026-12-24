"use client";

import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  HeartHandshake,
  Home,
  MapPin,
  Package,
  Radio,
  Shield,
  Truck,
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

const phases = [
  { name: "Prevención", state: "done" },
  { name: "Preparación", state: "done" },
  { name: "Respuesta", state: "active" },
  { name: "Recuperación", state: "next" },
];

const needs = [
  { item: "Agua potable", target: "12.000 L", delivered: 65, tone: "warning" as Tone, status: "En curso" },
  { item: "Alimentos", target: "3.420 raciones", delivered: 82, tone: "success" as Tone, status: "Al día" },
  { item: "Abrigo y frazadas", target: "850 kits", delivered: 48, tone: "danger" as Tone, status: "Crítico" },
  { item: "Atención en salud", target: "2 brigadas", delivered: 100, tone: "success" as Tone, status: "Cubierto" },
  { item: "Apoyo psicosocial", target: "6 equipos", delivered: 33, tone: "danger" as Tone, status: "Crítico" },
];

const actors = [
  { name: "Municipalidad de Viña del Mar", role: "Coordinación general", status: "Activo" },
  { name: "SENAPRED", role: "Alerta y monitoreo", status: "Activo" },
  { name: "Cruz Roja Chilena", role: "Primeros auxilios", status: "Activo" },
  { name: "Bomberos de Chile", role: "Control de incendio", status: "Activo" },
  { name: "UST Voluntariado", role: "Apoyo logístico", status: "En espera" },
];

const shelters = [
  { name: "Escuela Alto Miraflores", occupancy: 120, capacity: 150 },
  { name: "Gimnasio Municipal", occupancy: 84, capacity: 100 },
  { name: "Sede Vecinal El Bosque", occupancy: 46, capacity: 60 },
];

const shipments = [
  { code: "SUM-041", detail: "Agua y alimentos · 1,2 t", eta: "Hoy 16:30", state: "En ruta" },
  { code: "SUM-039", detail: "Frazadas y colchonetas", eta: "Entregado 11:20", state: "Completado" },
  { code: "SUM-042", detail: "Kit de higiene familiar", eta: "Mañana 09:00", state: "Programado" },
];

export function HumanitariaModule() {
  const notify = useDemoNotify();

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Gestión del riesgo de desastres · ciclo de emergencia"
        title="Gestión humanitaria"
        description="Coordinación de respuesta, evaluación de necesidades y continuidad operativa del territorio."
        actions={
          <>
            <GhostButton icon={Radio}>Centro de mando</GhostButton>
            <PrimaryButton icon={HeartHandshake}>Registrar ayuda</PrimaryButton>
          </>
        }
      />

      <Card className="overflow-hidden">
        <div className="flex flex-col gap-4 border-l-4 border-status-danger-bar p-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Pill tone="danger">Emergencia activa</Pill>
              <span className="text-2xs text-muted">Declarada 29 nov 2026 · 08:15</span>
            </div>
            <h2 className="mt-2 font-display text-xl font-medium text-ink">
              Incendio forestal · Sector Alto Miraflores
            </h2>
            <p className="mt-1 inline-flex items-center gap-1.5 text-2xs text-muted">
              <MapPin className="size-3.5 text-status-danger-bar" /> Viña del Mar, Región de Valparaíso
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Pill tone="warning" dot={false}>Nivel 2 · Alerta naranja</Pill>
          </div>
        </div>

        <div className="border-t border-app-line-soft bg-app-surface px-5 py-4">
          <div className="grid grid-cols-2 gap-2 sm:hidden">
            {phases.map((phase, index) => (
              <div
                key={phase.name}
                className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 ${
                  phase.state === "active"
                    ? "border-status-danger-bar/30 bg-status-danger-bg"
                    : phase.state === "done"
                      ? "border-status-success-bar/25 bg-white"
                      : "border-app-line bg-white"
                }`}
              >
                <span
                  className={`grid size-6 shrink-0 place-items-center rounded-full text-2xs font-bold ${
                    phase.state === "active"
                      ? "bg-status-danger-bar text-white"
                      : phase.state === "done"
                        ? "bg-status-success-bg text-status-success"
                        : "border border-app-line bg-white text-muted"
                  }`}
                >
                  {phase.state === "done" ? <CheckCircle2 className="size-3.5" /> : index + 1}
                </span>
                <span
                  className={`text-2xs font-semibold ${
                    phase.state === "active" ? "text-status-danger" : phase.state === "done" ? "text-status-success" : "text-muted"
                  }`}
                >
                  {phase.name}
                </span>
              </div>
            ))}
          </div>

          <div className="hidden items-center sm:flex">
            {phases.map((phase, index) => (
              <div key={phase.name} className="flex min-w-0 flex-1 items-center">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className={`grid size-6 shrink-0 place-items-center rounded-full text-2xs font-bold ${
                      phase.state === "active"
                        ? "bg-status-danger-bar text-white ring-4 ring-status-danger-bg"
                        : phase.state === "done"
                          ? "bg-status-success-bg text-status-success"
                          : "border border-app-line bg-white text-muted"
                    }`}
                  >
                    {phase.state === "done" ? <CheckCircle2 className="size-3.5" /> : index + 1}
                  </span>
                  <span
                    className={`text-2xs font-semibold ${
                      phase.state === "active" ? "text-status-danger" : phase.state === "done" ? "text-status-success" : "text-muted"
                    }`}
                  >
                    {phase.name}
                  </span>
                </div>
                {index < phases.length - 1 && (
                  <span className={`mx-2 h-px flex-1 ${phase.state === "done" ? "bg-status-success-bar/30" : "bg-app-control"}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi label="Personas afectadas" value="3.420" hint="1.180 familias registradas" tone="danger" icon={Users} />
        <Kpi label="Albergues activos" value="6" hint="250 personas alojadas" tone="info" icon={Home} />
        <Kpi label="Suministros entregados" value="78" unit="%" hint="Meta de las primeras 72 h" trend="+14%" tone="success" icon={Package} />
        <Kpi label="Equipos en terreno" value="42" hint="Voluntarios y brigadistas" tone="neutral" icon={HeartHandshake} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.55fr_1fr]">
        <div className="min-w-0 space-y-4">
          <Card>
            <CardHeader
              title="Necesidades prioritarias"
              subtitle="Evaluación rápida · actualizada hoy 14:20"
              action={<Pill tone="danger">2 críticas</Pill>}
            />
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left">
                <thead>
                  <tr className="border-b border-app-line-soft text-2xs font-semibold tracking-[0.1em] text-muted uppercase">
                    <th className="px-5 py-2.5 font-semibold">Necesidad</th>
                    <th className="px-3 py-2.5 font-semibold">Requerimiento</th>
                    <th className="px-3 py-2.5 font-semibold">Cobertura</th>
                    <th className="px-5 py-2.5 text-right font-semibold">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-app-line-subtle">
                  {needs.map((need) => (
                    <tr key={need.item}>
                      <td className="px-5 py-3 text-2xs font-medium text-ink">{need.item}</td>
                      <td className="px-3 py-3 text-2xs text-muted">{need.target}</td>
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-24"><Progress value={need.delivered} tone={need.tone} height="h-1" /></div>
                          <span className="text-2xs font-semibold text-ink">{need.delivered}%</span>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-right">
                        <Pill tone={need.tone}>{need.status}</Pill>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-start gap-2 border-t border-app-line-soft px-5 py-3 text-2xs leading-relaxed text-muted">
              <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-status-danger-bar" />
              Abrigo y apoyo psicosocial bajo el umbral mínimo. Se solicitó refuerzo al nivel regional.
            </div>
          </Card>

          <Card>
            <CardHeader title="Logística humanitaria" subtitle="Cadena de suministro de la emergencia" />
            <ul className="divide-y divide-app-line-subtle">
              {shipments.map((shipment) => (
                <li key={shipment.code} className="flex items-center gap-3 px-5 py-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-app-surface-muted text-app-accent">
                    <Truck className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-2xs font-semibold text-ink">{shipment.code}</p>
                      <span className="text-2xs text-muted">· {shipment.detail}</span>
                    </div>
                    <p className="mt-0.5 text-2xs text-muted">{shipment.eta}</p>
                  </div>
                  <Pill
                    tone={shipment.state === "Completado" ? "success" : shipment.state === "En ruta" ? "info" : "neutral"}
                  >
                    {shipment.state}
                  </Pill>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <CardHeader
              title="Preparación y lecciones"
              subtitle="Protocolos y capacidades del territorio"
              action={<Pill tone="success" dot={false}>3 de 4 al día</Pill>}
            />
            <ul className="divide-y divide-app-line-subtle">
              {[
                { label: "Mapa de riesgo comunal", detail: "Actualizado oct 2026", status: "Al día", tone: "success" as Tone },
                { label: "Protocolo de evacuación", detail: "Revisión pendiente en 2 sectores", status: "En revisión", tone: "warning" as Tone },
                { label: "Convenios con albergues", detail: "6 recintos vigentes", status: "Vigente", tone: "success" as Tone },
                { label: "Simulacro anual", detail: "Realizado el 12 oct 2026", status: "Completado", tone: "success" as Tone },
              ].map((item) => (
                <li key={item.label} className="flex items-center justify-between gap-3 px-5 py-2.5">
                  <div>
                    <p className="text-2xs font-medium text-ink">{item.label}</p>
                    <p className="mt-0.5 text-2xs text-muted">{item.detail}</p>
                  </div>
                  <Pill tone={item.tone}>{item.status}</Pill>
                </li>
              ))}
            </ul>
            <div className="flex items-start gap-2 border-t border-app-line-soft px-5 py-3 text-2xs leading-relaxed text-muted">
              <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-status-warning-bar" />
              Lección 2026: reforzar abastecimiento de abrigo durante las primeras 24 horas.
            </div>
          </Card>
        </div>

        <div className="min-w-0 space-y-4">
          <Card>
            <CardHeader
              title="Coordinación"
              subtitle="Actores en el puesto de mando"
              action={<Pill tone="success" dot={false}>5 activos</Pill>}
            />
            <ul className="divide-y divide-app-line-subtle">
              {actors.map((actor) => (
                <li key={actor.name} className="flex items-center gap-2.5 px-5 py-2.5">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-app-surface-muted text-2xs font-bold text-app-accent">
                    {actor.name.slice(0, 2).toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-2xs font-medium text-ink">{actor.name}</p>
                    <p className="text-2xs text-muted">{actor.role}</p>
                  </div>
                  <span
                    className={`size-1.5 shrink-0 rounded-full ${actor.status === "Activo" ? "bg-status-success-bar" : "bg-status-warning-bar"}`}
                    title={actor.status}
                  />
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <CardHeader title="Albergues" subtitle="Ocupación actual" />
            <div className="space-y-4 px-5 py-4">
              {shelters.map((shelter) => {
                const value = Math.round((shelter.occupancy / shelter.capacity) * 100);
                return (
                  <div key={shelter.name}>
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-2xs font-medium text-ink">{shelter.name}</p>
                      <span className="shrink-0 text-2xs tabular-nums text-muted">
                        {shelter.occupancy}/{shelter.capacity}
                      </span>
                    </div>
                    <div className="mt-1.5">
                      <Progress value={value} tone={value >= 85 ? "warning" : "success"} height="h-1.5" />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card>
            <CardHeader title="Continuidad operativa" subtitle="Servicios esenciales" />
            <ul className="divide-y divide-app-line-subtle">
              {[
                { label: "Recolección de residuos", value: "Operativa", tone: "success" as Tone },
                { label: "Agua potable", value: "Restringida", tone: "warning" as Tone },
                { label: "Alumbrado público", value: "Operativa", tone: "success" as Tone },
                { label: "Atención municipal", value: "Remota", tone: "info" as Tone },
              ].map((item) => (
                <li key={item.label} className="flex items-center justify-between gap-2 px-5 py-2.5">
                  <span className="text-2xs text-ink-soft">{item.label}</span>
                  <Pill tone={item.tone}>{item.value}</Pill>
                </li>
              ))}
            </ul>
            <div className="border-t border-app-line-soft px-5 py-3">
              <button
                type="button"
                onClick={() => notify("Ver plan de continuidad")}
                className="inline-flex cursor-pointer items-center gap-1 text-2xs font-semibold text-moss hover:underline"
              >
                Ver plan de continuidad <ArrowUpRight className="size-3" />
              </button>
            </div>
          </Card>

          <div className="flex items-start gap-2.5 rounded-xl border border-app-control bg-app-surface-muted px-4 py-3 text-2xs leading-relaxed text-ink-soft">
            <Shield className="mt-0.5 size-3.5 shrink-0 text-moss" />
            <p>
              Última simulación de evacuación: 12 oct 2026. Cumplimiento del protocolo comunal: 94%.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
