"use client";

import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Download,
  FileText,
  Plus,
  Recycle,
  RefreshCw,
} from "lucide-react";
import { pct, streams } from "@/lib/gestion";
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
} from "@/components/gestion/ui";

const toneByStatus: Record<string, Tone> = {
  "Al día": "success",
  "En curso": "warning",
  "En riesgo": "danger",
};

const obligations = [
  { label: "Registro de productor vigente", meta: "Resolución 412 · MMA", status: "Completado", tone: "success" as const, icon: CheckCircle2 },
  { label: "Plan de gestión 2026 aprobado", meta: "Presentado en marzo", status: "Completado", tone: "success" as const, icon: CheckCircle2 },
  { label: "Reporte anual de valorización", meta: "Vence 31 dic 2026", status: "En curso", tone: "warning" as const, icon: Clock3 },
  { label: "Auditoría del SIG", meta: "Programada 20 ene 2027", status: "Programada", tone: "info" as const, icon: Clock3 },
  { label: "Manifiestos de residuos peligrosos", meta: "3 documentos pendientes", status: "Con brecha", tone: "danger" as const, icon: AlertTriangle },
];

const docs = [
  { name: "Plan de gestión 2026", type: "PDF", size: "2,4 MB", date: "12 mar" },
  { name: "Reporte trimestral Q3", type: "XLSX", size: "860 KB", date: "04 oct" },
  { name: "Manifiestos octubre", type: "ZIP", size: "1,1 MB", date: "Pendiente" },
];

export function RepModule() {
  const totalTarget = streams.reduce((acc, stream) => acc + stream.target, 0);
  const totalCollected = streams.reduce((acc, stream) => acc + stream.collected, 0);
  const globalPct = pct(totalCollected, totalTarget);

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Ley 20.920 · Responsabilidad extendida del productor"
        title="Cumplimiento REP"
        description="Trazabilidad de productos prioritarios, metas de valorización y evidencia del sistema de gestión. Año de cumplimiento 2026."
        actions={
          <>
            <GhostButton icon={Download}>Exportar SINADER</GhostButton>
            <PrimaryButton icon={Plus}>Registrar valorización</PrimaryButton>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi label="Meta global" value="3.745" unit="t" hint="6 flujos prioritarios" tone="neutral" icon={Recycle} />
        <Kpi label="Valorizado" value="3.041" unit="t" hint="Acumulado a noviembre" trend="+12%" tone="success" icon={CheckCircle2} />
        <Kpi label="Brecha anual" value="704" unit="t" hint="Cierre 31 dic 2026" tone="warning" icon={AlertTriangle} />
        <Kpi label="Tasa de cumplimiento" value="81,2" unit="%" hint="Ponderado por toneladas" trend="+4,2 pts" tone="success" icon={RefreshCw} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.7fr_1fr]">
        <Card className="min-w-0">
          <CardHeader
            title="Flujos prioritarios"
            subtitle="Avance contra meta anual · toneladas"
            action={
              <div className="flex items-center gap-2 text-[0.6rem] text-muted">
                <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-[#4a8b52]" /> Al día</span>
                <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-[#c18a2f]" /> En curso</span>
                <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-[#c24a38]" /> En riesgo</span>
              </div>
            }
          />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="border-b border-[#edece2] text-[0.58rem] font-semibold tracking-[0.1em] text-muted uppercase">
                  <th className="px-5 py-2.5 font-semibold">Flujo</th>
                  <th className="px-3 py-2.5 text-right font-semibold">Meta</th>
                  <th className="px-3 py-2.5 text-right font-semibold">Valorizado</th>
                  <th className="px-3 py-2.5 font-semibold">Avance</th>
                  <th className="px-5 py-2.5 text-right font-semibold">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f3f2e8]">
                {streams.map((stream) => {
                  const value = pct(stream.collected, stream.target);
                  return (
                    <tr key={stream.name} className="transition-colors hover:bg-[#fbfaf4]">
                      <td className="px-5 py-3.5 text-xs font-medium text-ink">{stream.name}</td>
                      <td className="px-3 py-3.5 text-right text-[0.68rem] tabular-nums text-muted">
                        {stream.target.toLocaleString("es-CL")} t
                      </td>
                      <td className="px-3 py-3.5 text-right text-[0.68rem] font-semibold tabular-nums text-ink">
                        {stream.collected.toLocaleString("es-CL")} t
                      </td>
                      <td className="px-3 py-3.5">
                        <div className="flex items-center gap-2">
                          <div className="w-24">
                            <Progress value={value} tone={toneByStatus[stream.status]} height="h-1" />
                          </div>
                          <span className="text-[0.62rem] font-semibold tabular-nums text-ink-soft">{value}%</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <Pill tone={toneByStatus[stream.status]}>{stream.status}</Pill>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="border-t border-[#e4e4d8] bg-[#fbfaf4]">
                  <td className="px-5 py-3 text-[0.65rem] font-semibold text-ink">Total</td>
                  <td className="px-3 py-3 text-right text-[0.68rem] tabular-nums text-ink">{totalTarget.toLocaleString("es-CL")} t</td>
                  <td className="px-3 py-3 text-right text-[0.68rem] font-semibold tabular-nums text-ink">{totalCollected.toLocaleString("es-CL")} t</td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-24"><Progress value={globalPct} tone="success" height="h-1" /></div>
                      <span className="text-[0.62rem] font-semibold text-ink">{globalPct}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3" />
                </tr>
              </tfoot>
            </table>
          </div>
          <div className="flex items-start gap-2.5 border-t border-[#edece2] px-5 py-3.5 text-[0.62rem] leading-relaxed text-muted">
            <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-[#c24a38]" />
            RAEE requiere 112 t adicionales para cerrar la brecha. El sistema alerta 90 días antes del
            cierre reglamentario.
          </div>
        </Card>

        <div className="min-w-0 space-y-4">
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[0.62rem] font-semibold tracking-[0.1em] text-muted uppercase">Cierre anual</p>
                <p className="mt-1 text-xs text-ink-soft">Meta global ponderada</p>
              </div>
              <Pill tone="success">En curso</Pill>
            </div>
            <div className="mt-5 flex items-center gap-5">
              <div
                className="relative grid size-28 shrink-0 place-items-center rounded-full"
                style={{
                  background: `conic-gradient(#1e4d2b 0 ${globalPct}%, #e8ebe3 ${globalPct}% 100%)`,
                }}
              >
                <div className="grid size-[5.1rem] place-items-center rounded-full bg-white">
                  <div className="text-center">
                    <p className="font-display text-2xl leading-none font-medium text-ink">{globalPct}%</p>
                    <p className="mt-0.5 text-[0.55rem] text-muted">cumplido</p>
                  </div>
                </div>
              </div>
              <div className="space-y-2.5 text-[0.68rem]">
                <div>
                  <p className="text-muted">Días restantes</p>
                  <p className="font-semibold text-ink">31 días</p>
                </div>
                <div>
                  <p className="text-muted">Brecha total</p>
                  <p className="font-semibold text-ink">704 t</p>
                </div>
                <div>
                  <p className="text-muted">Flujos en riesgo</p>
                  <p className="font-semibold text-[#c24a38]">1 de 6</p>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Obligaciones del período" subtitle="Ley 20.920 y normativa asociada" />
            <ul className="divide-y divide-[#f3f2e8]">
              {obligations.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label} className="flex items-start gap-3 px-5 py-3">
                    <span
                      className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full ${
                        item.tone === "success"
                          ? "bg-[#e4efdf] text-[#2d5f34]"
                          : item.tone === "danger"
                            ? "bg-[#f8e4df] text-[#9a3426]"
                            : item.tone === "warning"
                              ? "bg-[#f9ecd4] text-[#7f5418]"
                              : "bg-[#e0edf2] text-[#1f6a85]"
                      }`}
                    >
                      <Icon className="size-3" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.68rem] font-medium text-ink">{item.label}</p>
                      <p className="mt-0.5 text-[0.58rem] text-muted">{item.meta}</p>
                    </div>
                    <span className="mt-1 text-[0.55rem] font-semibold tracking-wide text-muted uppercase">
                      {item.status}
                    </span>
                  </li>
                );
              })}
            </ul>
          </Card>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_1.6fr]">
        <Card className="min-w-0">
          <CardHeader
            title="Evidencia"
            subtitle="Repositorio documental"
            action={<GhostButton icon={FileText}>Abrir</GhostButton>}
          />
          <ul className="divide-y divide-[#f3f2e8]">
            {docs.map((doc) => (
              <li key={doc.name} className="flex items-center gap-3 px-5 py-3">
                <span className="grid size-8 place-items-center rounded-lg bg-[#f6f5ed] text-[0.5rem] font-bold tracking-wide text-[#58724e]">
                  {doc.type}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[0.68rem] font-medium text-ink">{doc.name}</p>
                  <p className="mt-0.5 text-[0.58rem] text-muted">{doc.size} · {doc.date}</p>
                </div>
                <ArrowUpRight className="size-3.5 text-[#c6ccbb]" />
              </li>
            ))}
          </ul>
        </Card>

        <Card className="flex min-w-0 flex-col justify-between gap-5 bg-[#f6f5ed] p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <p className="text-[0.6rem] font-semibold tracking-[0.14em] text-[#58724e] uppercase">Integración SIG</p>
              <p className="mt-2 font-display text-lg leading-snug font-medium text-ink">
                Los datos de valorización se sincronizan con el reporte anual y la matriz de riesgo.
              </p>
              <p className="mt-1.5 text-[0.65rem] leading-relaxed text-muted">
                Cada tonelada declarada genera evidencia trazable, responsable y fecha de verificación.
              </p>
            </div>
            <button
              type="button"
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-[#cbd3c3] bg-white px-3.5 py-2 text-xs font-semibold text-ink hover:border-[#a3b39a]"
            >
              Ver trazabilidad <ArrowUpRight className="size-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 border-t border-[#dde5da] pt-4">
            {[
              { label: "Trazabilidad", value: "100%" },
              { label: "Última conciliación", value: "28 nov" },
              { label: "Evidencias pendientes", value: "3" },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-[0.55rem] tracking-wide text-muted uppercase">{item.label}</p>
                <p className="mt-1 text-sm font-semibold text-ink">{item.value}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
