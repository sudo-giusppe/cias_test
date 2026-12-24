"use client";

import {
  AlertTriangle,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FileCheck2,
  FileText,
  Plus,
  ShieldCheck,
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

const frameworks = [
  { name: "Ley 20.920 · REP", scope: "Productos prioritarios y metas", value: 81, tone: "success" as Tone, status: "En curso" },
  { name: "ISO 14001:2015", scope: "Sistema de gestión ambiental", value: 92, tone: "success" as Tone, status: "Certificado" },
  { name: "ISO 45001:2018", scope: "Seguridad y salud en el trabajo", value: 78, tone: "warning" as Tone, status: "En mejora" },
  { name: "GRI Standards 2021", scope: "Reporte de sostenibilidad", value: 88, tone: "success" as Tone, status: "Publicado" },
  { name: "Agenda 2030 · ODS", scope: "Alineación estratégica", value: 74, tone: "info" as Tone, status: "En curso" },
];

const audits = [
  { day: "12", month: "DIC", title: "Auditoría interna SIG", detail: "ISO 14001 / 45001 · equipo interno", state: "Programada", tone: "info" as Tone },
  { day: "20", month: "ENE", title: "Verificación REP 2026", detail: "Auditor externo · alcance nacional", state: "Programada", tone: "warning" as Tone },
  { day: "05", month: "FEB", title: "Revisión por la dirección", detail: "Comité de sostenibilidad", state: "Confirmada", tone: "success" as Tone },
];

const nonconformities = [
  {
    id: "NC-014",
    finding: "Derrame no contenido en bodega de sustancias peligrosas",
    origin: "ISO 14001",
    owner: "J. Silva",
    due: "15 dic",
    status: "En tratamiento",
    tone: "danger" as Tone,
  },
  {
    id: "NC-011",
    finding: "Manifiesto de residuos incompleto en 3 traslados",
    origin: "Ley REP",
    owner: "C. Méndez",
    due: "09 dic",
    status: "En revisión",
    tone: "warning" as Tone,
  },
  {
    id: "NC-008",
    finding: "Falta de simulacro de evacuación en sede norte",
    origin: "ISO 45001",
    owner: "A. Rivas",
    due: "28 nov",
    status: "Cerrada",
    tone: "success" as Tone,
  },
];

const documents = [
  { name: "Política integrada HSE", meta: "Vigente · revisión anual", state: "Al día", tone: "success" as Tone },
  { name: "Matriz legal REP", meta: "Actualizada oct 2026", state: "Al día", tone: "success" as Tone },
  { name: "Certificado ISO 14001", meta: "Vence mar 2027", state: "Vigente", tone: "success" as Tone },
  { name: "Informe GRI 2025", meta: "Publicado · 128 páginas", state: "Publicado", tone: "info" as Tone },
];

export function CumplimientoModule() {
  const notify = useDemoNotify();

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Compliance y marco normativo"
        title="Cumplimiento regulatorio"
        description="Seguimiento de obligaciones legales, estándares voluntarios, auditorías y no conformidades del sistema."
        actions={
          <>
            <GhostButton icon={Download}>Exportar expediente</GhostButton>
            <PrimaryButton icon={Plus}>Programar auditoría</PrimaryButton>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi label="Madurez del sistema" value="94" unit="%" hint="Índice integrado de gestión" trend="+6 pts" tone="success" icon={ShieldCheck} />
        <Kpi label="Obligaciones cumplidas" value="18" unit="/ 21" hint="3 con evidencia pendiente" tone="info" icon={ClipboardCheck} />
        <Kpi label="Auditorías del período" value="4" hint="3 internas · 1 externa" tone="neutral" icon={CalendarDays} />
        <Kpi label="No conformidades" value="2" hint="Abiertas · 1 cerrada" trend="-3" tone="warning" icon={AlertTriangle} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.35fr_1fr]">
        <Card className="min-w-0">
          <CardHeader
            title="Marcos aplicables"
            subtitle="Cumplimiento por estándar"
            action={<Pill tone="success" dot={false}>5 marcos</Pill>}
          />
          <div className="divide-y divide-app-line-subtle">
            {frameworks.map((framework) => (
              <div key={framework.name} className="px-5 py-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-ink">{framework.name}</p>
                    <p className="mt-0.5 text-2xs text-muted">{framework.scope}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="text-2xs font-semibold tabular-nums text-ink">{framework.value}%</span>
                    <Pill tone={framework.tone}>{framework.status}</Pill>
                  </div>
                </div>
                <div className="mt-2.5">
                  <Progress value={framework.value} tone={framework.tone} height="h-1.5" />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="min-w-0 space-y-4">
          <Card>
            <CardHeader title="Calendario de auditoría" subtitle="Próximos 90 días" />
            <ul className="divide-y divide-app-line-subtle px-5">
              {audits.map((audit) => (
                <li key={audit.title} className="flex items-center gap-3 py-3.5">
                  <div className="flex w-10 shrink-0 flex-col items-center rounded-lg border border-app-line bg-app-surface py-1.5">
                    <span className="font-display text-base leading-none font-semibold text-ink">{audit.day}</span>
                    <span className="mt-0.5 text-2xs font-semibold tracking-wide text-muted">{audit.month}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-2xs font-medium text-ink">{audit.title}</p>
                    <p className="mt-0.5 truncate text-2xs text-muted">{audit.detail}</p>
                  </div>
                  <Pill tone={audit.tone}>{audit.state}</Pill>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-5">
            <p className="text-2xs font-semibold tracking-[0.12em] text-muted uppercase">Declaración de conformidad</p>
            <div className="mt-3 flex items-center gap-4">
              <div
                className="relative grid size-16 shrink-0 place-items-center rounded-full"
                style={{ background: "conic-gradient(var(--color-forest) 0 94%, var(--color-app-track) 94% 100%)" }}
              >
                <div className="grid size-12 place-items-center rounded-full bg-white">
                  <span className="font-display text-sm font-semibold text-ink">94%</span>
                </div>
              </div>
              <p className="text-2xs leading-relaxed text-ink-soft">
                Sin brechas críticas detectadas. Las 2 no conformidades abiertas tienen plan de acción
                vigente y responsable asignado.
              </p>
            </div>
          </Card>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <Card className="min-w-0">
          <CardHeader
            title="No conformidades y hallazgos"
            subtitle="Seguimiento hasta el cierre"
            action={<GhostButton icon={FileText}>Ver bitácora</GhostButton>}
          />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left">
              <thead>
                <tr className="border-b border-app-line-soft text-2xs font-semibold tracking-[0.1em] text-muted uppercase">
                  <th className="px-5 py-2.5 font-semibold">ID</th>
                  <th className="px-3 py-2.5 font-semibold">Hallazgo</th>
                  <th className="px-3 py-2.5 font-semibold">Origen</th>
                  <th className="px-3 py-2.5 font-semibold">Responsable</th>
                  <th className="px-3 py-2.5 font-semibold">Plazo</th>
                  <th className="px-5 py-2.5 text-right font-semibold">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-app-line-subtle">
                {nonconformities.map((item) => (
                  <tr key={item.id} className="hover:bg-app-surface">
                    <td className="px-5 py-3 text-2xs font-semibold whitespace-nowrap text-muted">{item.id}</td>
                    <td className="max-w-[16rem] px-3 py-3 text-2xs leading-snug font-medium text-ink">
                      {item.finding}
                    </td>
                    <td className="px-3 py-3 text-2xs whitespace-nowrap text-muted">{item.origin}</td>
                    <td className="px-3 py-3 text-2xs text-ink-soft">{item.owner}</td>
                    <td className="px-3 py-3 text-2xs text-muted">{item.due}</td>
                    <td className="px-5 py-3 text-right">
                      <Pill tone={item.tone}>{item.status}</Pill>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-start gap-2 border-t border-app-line-soft px-5 py-3 text-2xs leading-relaxed text-muted">
            <FileCheck2 className="mt-0.5 size-3.5 shrink-0 text-app-accent" />
            Cada hallazgo requiere evidencia de cierre validada por el responsable del sistema.
          </div>
        </Card>

        <Card className="min-w-0">
          <CardHeader title="Expediente documental" subtitle="Documentos clave" />
          <ul className="divide-y divide-app-line-subtle">
            {documents.map((doc) => (
              <li key={doc.name} className="flex items-center gap-3 px-5 py-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-app-surface-muted text-app-accent">
                  <FileText className="size-3.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-2xs font-medium text-ink">{doc.name}</p>
                  <p className="mt-0.5 text-2xs text-muted">{doc.meta}</p>
                </div>
                <Pill tone={doc.tone}>{doc.state}</Pill>
              </li>
            ))}
          </ul>
          <div className="border-t border-app-line-soft px-5 py-3">
            <button
              type="button"
              onClick={() => notify("Abrir repositorio completo")}
              className="inline-flex cursor-pointer items-center gap-1 text-2xs font-semibold text-moss hover:underline"
            >
              Abrir repositorio completo <ArrowUpRight className="size-3" />
            </button>
          </div>
        </Card>
      </div>

      <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-app-control bg-app-surface-muted px-4 py-3 text-2xs text-ink-soft sm:flex-row sm:items-center">
        <p className="inline-flex items-center gap-2">
          <CheckCircle2 className="size-3.5 text-status-success-bar" />
          Última conciliación normativa: 25 nov 2026 · sin cambios regulatorios pendientes.
        </p>
        <p className="text-muted">Fuente: Diario Oficial y repositorio interno</p>
      </div>
    </div>
  );
}
