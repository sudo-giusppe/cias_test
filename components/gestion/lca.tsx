"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Cloud,
  Droplets,
  ExternalLink,
  Layers,
  RefreshCw,
  Zap,
} from "lucide-react";
import {
  Card,
  CardHeader,
  GhostButton,
  Kpi,
  PageHeader,
  Pill,
  PrimaryButton,
} from "@/components/gestion/ui";

type Product = {
  id: string;
  name: string;
  functionalUnit: string;
  gwp: number;
  water: number;
  energy: number;
  recyclable: number;
  stages: Array<{ name: string; share: number }>;
  hotspots: Array<{ name: string; share: number; note: string }>;
};

const products: Product[] = [
  {
    id: "pet",
    name: "Envase PET 500 ml",
    functionalUnit: "1 envase puesto en el mercado",
    gwp: 2.41,
    water: 4.8,
    energy: 18.2,
    recyclable: 71,
    stages: [
      { name: "Materia prima", share: 58 },
      { name: "Conversión", share: 19 },
      { name: "Distribución", share: 8 },
      { name: "Fin de vida", share: 15 },
    ],
    hotspots: [
      { name: "Resina virgen PET", share: 46, note: "Sustituir 30% por rPET reduce 0,52 kg CO₂e." },
      { name: "Energía de conversión", share: 19, note: "Contrato renovable evita 0,21 kg CO₂e." },
      { name: "Transporte carretero", share: 8, note: "Optimizar 420 km de ruta reduce 0,09 kg CO₂e." },
    ],
  },
  {
    id: "rpet",
    name: "Bandeja rPET 100% reciclado",
    functionalUnit: "1 bandeja de 250 g",
    gwp: 1.12,
    water: 2.1,
    energy: 9.4,
    recyclable: 84,
    stages: [
      { name: "Materia prima", share: 41 },
      { name: "Conversión", share: 26 },
      { name: "Distribución", share: 11 },
      { name: "Fin de vida", share: 22 },
    ],
    hotspots: [
      { name: "Escama rPET", share: 34, note: "Asegurar trazabilidad del reciclador local." },
      { name: "Termoformado", share: 26, note: "Ajustar ciclo reduce 0,08 kg CO₂e por lote." },
      { name: "Fin de vida", share: 22, note: "Mejorar separación para mantener reciclabilidad." },
    ],
  },
  {
    id: "vidrio",
    name: "Botella vidrio 330 ml",
    functionalUnit: "1 botella retornable",
    gwp: 3.85,
    water: 7.6,
    energy: 26.1,
    recyclable: 68,
    stages: [
      { name: "Materia prima", share: 52 },
      { name: "Fundición", share: 28 },
      { name: "Distribución", share: 7 },
      { name: "Fin de vida", share: 13 },
    ],
    hotspots: [
      { name: "Sílice y soda", share: 38, note: "Aumentar calcín reduce energía de fundición." },
      { name: "Fundición", share: 28, note: "Mayor tasa de retorno mejora el perfil ambiental." },
      { name: "Lavado y retorno", share: 12, note: "Optimizar logística de retorno por radio de 50 km." },
    ],
  },
];

const stageColors = ["#1e4d2b", "#4a8b52", "#a9c99b", "#f2c94c"];

const flow = ["Materia prima", "Conversión", "Distribución", "Uso", "Fin de vida"];

export function LcaModule() {
  const [productId, setProductId] = useState(products[0].id);
  const product = products.find((item) => item.id === productId) ?? products[0];
  const fmt = (value: number) => value.toFixed(2).replace(".", ",");
  const scenarios = [
    { name: "Línea base", factor: 1, note: "Diseño actual" },
    { name: "Ecodiseño moderado", factor: 0.82, note: "−18% de impacto" },
    { name: "Ecodiseño avanzado", factor: 0.64, note: "−36% de impacto" },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Análisis de ciclo de vida · openLCA"
        title="Inventario y huella ambiental"
        description="Modelo cradle-to-grave construido en openLCA. Base ecoinvent 3.10, método ReCiPe 2016 Midpoint (H)."
        actions={
          <>
            <GhostButton icon={ExternalLink}>Abrir en openLCA</GhostButton>
            <PrimaryButton icon={Layers}>Exportar ILCD</PrimaryButton>
          </>
        }
      />

      <Card className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-[0.6rem] font-semibold tracking-[0.1em] text-muted uppercase">Producto analizado</span>
          <select
            value={productId}
            onChange={(event) => setProductId(event.target.value)}
            className="rounded-lg border border-[#e0e2d6] bg-white px-3 py-2 text-xs font-medium text-ink focus:border-[#2f6b3b] focus:outline-none"
            aria-label="Seleccionar producto"
          >
            {products.map((item) => (
              <option key={item.id} value={item.id}>{item.name}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Pill tone="success" dot={false}>Modelo verificado</Pill>
          <span className="text-[0.6rem] text-muted">Unidad funcional: {product.functionalUnit}</span>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi label="Huella de carbono" value={String(product.gwp).replace(".", ",")} unit="kg CO₂e" hint="Por unidad funcional" trend="-8%" tone="success" icon={Cloud} />
        <Kpi label="Huella hídrica" value={String(product.water).replace(".", ",")} unit="L" hint="Consumo neto de agua" trend="-3%" tone="info" icon={Droplets} />
        <Kpi label="Energía incorporada" value={String(product.energy).replace(".", ",")} unit="MJ" hint="Demanda acumulada" tone="warning" icon={Zap} />
        <Kpi label="Reciclabilidad" value={String(product.recyclable)} unit="%" hint="Índice de diseño circular" trend="+5 pts" tone="success" icon={RefreshCw} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <div className="min-w-0 space-y-4">
          <Card>
            <CardHeader
              title="Contribución por etapa"
              subtitle="Porcentaje del impacto total · GWP 100"
              action={<Pill tone="success" dot={false}>{fmt(product.gwp)} kg CO₂e</Pill>}
            />
            <div className="space-y-4 px-5 py-5">
              {product.stages.map((stage, index) => (
                <div key={stage.name}>
                  <div className="flex items-center justify-between text-[0.68rem]">
                    <span className="flex items-center gap-2 font-medium text-ink">
                      <span className="size-2 rounded-sm" style={{ backgroundColor: stageColors[index] }} />
                      {stage.name}
                    </span>
                    <span className="font-semibold tabular-nums text-ink">{stage.share}%</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#eff0e6]">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${stage.share}%`, backgroundColor: stageColors[index] }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-start gap-2 border-t border-[#edece2] px-5 py-3 text-[0.6rem] leading-relaxed text-muted">
              <Layers className="mt-0.5 size-3.5 shrink-0 text-[#58724e]" />
              Materia prima concentra {product.stages[0].share}% del impacto. La etapa de uso se excluye
              por no presentar consumo energético relevante.
            </div>
          </Card>

          <Card>
            <CardHeader title="Flujo del proceso" subtitle="Cadena de valor modelada" />
            <div className="no-scrollbar overflow-x-auto px-5 py-5">
              <div className="flex min-w-[38rem] items-center">
                {flow.map((step, index) => (
                  <div key={step} className="flex flex-1 items-center">
                    <div
                      className={`flex-1 rounded-xl border px-3 py-3 text-center ${
                        index === 0
                          ? "border-[#1e4d2b] bg-[#1e4d2b] text-paper"
                          : "border-[#e4e4d8] bg-[#fbfaf4] text-ink-soft"
                      }`}
                    >
                      <p className="text-[0.55rem] font-semibold tracking-wider uppercase opacity-60">
                        Etapa {index + 1}
                      </p>
                      <p className="mt-1 text-[0.68rem] font-medium">{step}</p>
                    </div>
                    {index < flow.length - 1 && (
                      <ArrowRight className="mx-1 size-2.5 shrink-0 text-[#c6ccbb]" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader
              title="Escenarios de ecodiseño"
              subtitle="Variación estimada sobre la huella actual"
              action={<Pill tone="info" dot={false}>Simulación</Pill>}
            />
            <div className="space-y-4 px-5 py-5">
              {scenarios.map((scenario, index) => {
                const value = product.gwp * scenario.factor;
                return (
                  <div key={scenario.name}>
                    <div className="flex items-center justify-between text-[0.68rem]">
                      <span className="font-medium text-ink">{scenario.name}</span>
                      <span className="text-muted">
                        <span className="font-semibold text-ink">{fmt(value)}</span> kg CO₂e
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#eff0e6]">
                        <div
                          className={`h-full rounded-full ${index === 0 ? "bg-[#a9c99b]" : index === 1 ? "bg-[#4a8b52]" : "bg-[#1e4d2b]"}`}
                          style={{ width: `${Math.round(scenario.factor * 100)}%` }}
                        />
                      </div>
                      <span className="w-16 shrink-0 text-right text-[0.56rem] text-muted">{scenario.note}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        <div className="min-w-0 space-y-4">
          <Card>
            <CardHeader title="Distribución del impacto" subtitle="Participación por etapa" />
            <div className="flex flex-col items-center px-5 py-6">
              <div
                className="relative grid size-40 place-items-center rounded-full"
                style={{
                  background: `conic-gradient(${product.stages
                    .map((stage, index) => {
                      const start = product.stages.slice(0, index).reduce((acc, item) => acc + item.share, 0);
                      return `${stageColors[index]} ${start}% ${start + stage.share}%`;
                    })
                    .join(", ")})`,
                }}
              >
                <div className="grid size-[6.9rem] place-items-center rounded-full bg-white">
                  <div className="text-center">
                    <p className="font-display text-3xl leading-none font-medium text-ink">{fmt(product.gwp)}</p>
                    <p className="mt-1 text-[0.55rem] tracking-wide text-muted uppercase">kg CO₂e</p>
                  </div>
                </div>
              </div>

              <ul className="mt-6 w-full space-y-2">
                {product.stages.map((stage, index) => (
                  <li key={stage.name} className="flex items-center justify-between text-[0.65rem]">
                    <span className="flex items-center gap-2 text-ink-soft">
                      <span className="size-2 rounded-sm" style={{ backgroundColor: stageColors[index] }} />
                      {stage.name}
                    </span>
                    <span className="font-semibold tabular-nums text-ink">{stage.share}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>

          <Card>
            <CardHeader
              title="Puntos críticos"
              subtitle="Hotspots priorizados"
              action={<Pill tone="warning" dot={false}>3 acciones</Pill>}
            />
            <ul className="divide-y divide-[#f3f2e8]">
              {product.hotspots.map((hotspot) => (
                <li key={hotspot.name} className="px-5 py-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[0.68rem] font-medium text-ink">{hotspot.name}</p>
                    <span className="text-[0.62rem] font-semibold text-ink">{hotspot.share}%</span>
                  </div>
                  <p className="mt-1 text-[0.6rem] leading-relaxed text-muted">{hotspot.note}</p>
                </li>
              ))}
            </ul>
            <div className="border-t border-[#edece2] px-5 py-3">
              <button type="button" className="inline-flex items-center gap-1 text-[0.62rem] font-semibold text-[#2f6b3b] hover:underline">
                Generar plan de ecodiseño <ArrowUpRight className="size-3" />
              </button>
            </div>
          </Card>
        </div>
      </div>

      <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-[#e0e2d6] bg-[#f6f5ed] px-4 py-3 text-[0.62rem] text-ink-soft sm:flex-row sm:items-center">
        <p className="inline-flex items-center gap-2">
          <RefreshCw className="size-3.5 text-[#2f6b3b]" />
          Sincronizado con openLCA 2.0 · última actualización 28 nov 2026, 18:42
        </p>
        <p className="text-muted">Corte de datos: 1 unidad funcional · ecoinvent 3.10</p>
      </div>
    </div>
  );
}
