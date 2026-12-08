"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Globe2 } from "lucide-react";
import { geoGraticule10, geoOrthographic, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { FeatureCollection, Geometry } from "geojson";
import type { GeometryCollection, Topology } from "topojson-specification";
import world from "world-atlas/countries-110m.json";
import {
  countryContributions,
  topCountries,
  totalContributions,
} from "@/lib/countries";

const topology = world as unknown as Topology<{ countries: GeometryCollection }>;
const countries = feature(
  topology,
  topology.objects.countries,
) as unknown as FeatureCollection<Geometry, { name: string }>;

const projection = geoOrthographic()
  .translate([300, 300])
  .scale(250)
  .rotate([70, -12, 0])
  .clipAngle(90);

const path = geoPath(projection);
const graticulePath = path(geoGraticule10()) ?? "";
const spherePath = path({ type: "Sphere" }) ?? "";

const contributionById = new Map(
  countryContributions.map((country) => [country.id, country]),
);

function markerColor(contributions: number) {
  if (contributions >= 100) return "#f2c94c";
  if (contributions >= 20) return "#9acb78";
  return "#67b7d1";
}

function markerRadius(contributions: number) {
  return 3 + Math.sqrt(contributions) / 3.4;
}

export function GlobeAmericas() {
  const [selectedId, setSelectedId] = useState("152");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeId = hoveredId ?? selectedId;
  const active =
    countryContributions.find((country) => country.id === activeId) ??
    countryContributions[0];

  const countryShapes = useMemo(
    () =>
      countries.features.map((country) => ({
        id: String(country.id),
        name: country.properties.name,
        d: path(country) ?? "",
        contribution: contributionById.get(String(country.id)),
      })),
    [],
  );

  const markers = useMemo(
    () =>
      countryContributions
        .map((country) => {
          const point = projection(country.coordinates);
          return point ? { ...country, point } : null;
        })
        .filter((marker): marker is NonNullable<typeof marker> => marker !== null),
    [],
  );

  const activePoint = useMemo(() => {
    const marker = markers.find((item) => item.id === active.id);
    return marker?.point ?? null;
  }, [active.id, markers]);

  const maxContributions = topCountries[0]?.contributions ?? 1;
  const labelWidth = active.name.length * 6.2 + 52;
  const labelX = activePoint
    ? Math.min(Math.max(activePoint[0] + 12, 8), 600 - labelWidth - 8)
    : 0;
  const labelY = activePoint ? Math.max(activePoint[1] - 30, 8) : 0;

  return (
    <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
      {/* Globe */}
      <div className="relative mx-auto w-full max-w-[35rem] lg:pt-4">
        <div className="mb-6 lg:hidden">
          <p className="text-[0.62rem] font-semibold tracking-[0.22em] text-lime uppercase">
            Huella regional
          </p>
          <h2 className="mt-3 font-display text-[1.75rem] leading-[1.08] font-medium tracking-tight text-paper">
            Una red que también se lee en el mapa.
          </h2>
        </div>
        <div
          className="pointer-events-none absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(242,201,76,0.16),transparent_65%)] blur-2xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-[12%] -left-[4%] size-24 rounded-full bg-[#0fa9d3]/10 blur-2xl"
          aria-hidden="true"
        />

        <svg
          viewBox="0 0 600 600"
          className="relative z-10 h-auto w-full drop-shadow-[0_30px_50px_rgba(0,0,0,0.35)]"
          role="img"
          aria-label="Globo terráqueo centrado en América con los países que han contribuido a la conferencia"
        >
          <defs>
            <radialGradient id="globe-ocean" cx="38%" cy="32%" r="72%">
              <stop offset="0%" stopColor="#1d4a32" />
              <stop offset="58%" stopColor="#143a26" />
              <stop offset="100%" stopColor="#0a2417" />
            </radialGradient>
            <radialGradient id="globe-shine" cx="32%" cy="24%" r="62%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
              <stop offset="55%" stopColor="#ffffff" stopOpacity="0.02" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <clipPath id="globe-clip">
              <circle cx="300" cy="300" r="250" />
            </clipPath>
          </defs>

          <circle cx="300" cy="300" r="250" fill="url(#globe-ocean)" />
          <g clipPath="url(#globe-clip)">
            <path
              d={graticulePath}
              fill="none"
              stroke="#f2c94c"
              strokeOpacity="0.13"
              strokeWidth="0.8"
            />

            {countryShapes.map((shape) => {
              if (!shape.d) return null;
              const isActive = shape.contribution?.id === active.id;
              const isHovered = shape.contribution?.id === hoveredId;
              const fill = isHovered
                ? "#9bcc78"
                : isActive
                  ? "#7fb764"
                  : shape.contribution
                    ? "#54875c"
                    : "#3a6a46";

              return (
                <path
                  key={shape.id}
                  d={shape.d}
                  fill={fill}
                  stroke="#0b2416"
                  strokeWidth="0.6"
                  className={
                    shape.contribution
                      ? "cursor-pointer transition-colors duration-200"
                      : "transition-colors duration-200"
                  }
                  onClick={() => shape.contribution && setSelectedId(shape.contribution.id)}
                  onMouseEnter={() =>
                    shape.contribution && setHoveredId(shape.contribution.id)
                  }
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <title>{shape.name}</title>
                </path>
              );
            })}

            {markers.map((marker) => {
              const color = markerColor(marker.contributions);
              const radius = markerRadius(marker.contributions);
              const isActive = marker.id === active.id;
              const isTop = marker.contributions >= 100;

              return (
                <g key={marker.id}>
                  {isTop && (
                    <circle
                      cx={marker.point[0]}
                      cy={marker.point[1]}
                      r={radius + 4}
                      fill="none"
                      stroke={color}
                      strokeWidth="1.2"
                      className="globe-ring"
                      style={{
                        animationDelay:
                          marker.id === "152" ? "0s" : marker.id === "484" ? "1.2s" : "0.6s",
                      }}
                    />
                  )}
                  <circle
                    cx={marker.point[0]}
                    cy={marker.point[1]}
                    r={isActive ? radius + 2 : radius}
                    fill={color}
                    stroke="#0f2b1c"
                    strokeWidth="1.4"
                    className="cursor-pointer transition-all duration-200"
                    onClick={() => setSelectedId(marker.id)}
                    onMouseEnter={() => setHoveredId(marker.id)}
                    onMouseLeave={() => setHoveredId(null)}
                  >
                    <title>{`${marker.name}: ${marker.contributions} contribuciones`}</title>
                  </circle>
                  {isActive && (
                    <circle
                      cx={marker.point[0]}
                      cy={marker.point[1]}
                      r={radius + 5}
                      fill="none"
                      stroke="#faf8f1"
                      strokeOpacity="0.65"
                      strokeWidth="1"
                    />
                  )}
                </g>
              );
            })}

            {markers
              .filter((marker) => marker.contributions >= 100)
              .map((marker) => (
                <text
                  key={`label-${marker.id}`}
                  x={Math.min(marker.point[0] + 10, 548)}
                  y={marker.point[1] - 9}
                  fill="#f2c94c"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="var(--font-inter), system-ui, sans-serif"
                  stroke="#0b2416"
                  strokeWidth="3"
                  strokeOpacity="0.9"
                  paintOrder="stroke"
                  pointerEvents="none"
                >
                  {marker.name}
                </text>
              ))}

            {activePoint && active.contributions < 100 && (
              <g pointerEvents="none">
                <line
                  x1={activePoint[0]}
                  y1={activePoint[1] - 6}
                  x2={labelX + 4}
                  y2={labelY + 16}
                  stroke={markerColor(active.contributions)}
                  strokeOpacity="0.6"
                  strokeWidth="0.8"
                />
                <rect
                  x={labelX}
                  y={labelY}
                  width={labelWidth}
                  height="23"
                  rx="5"
                  fill="#0b2416"
                  stroke={markerColor(active.contributions)}
                  strokeOpacity="0.55"
                  strokeWidth="0.8"
                />
                <text
                  x={labelX + 9}
                  y={labelY + 15}
                  fill="#faf8f1"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="var(--font-inter), system-ui, sans-serif"
                >
                  {active.name} · {active.contributions}
                </text>
              </g>
            )}
          </g>

          <circle
            cx="300"
            cy="300"
            r="250"
            fill="url(#globe-shine)"
            pointerEvents="none"
          />
          <circle
            cx="300"
            cy="300"
            r="250"
            fill="none"
            stroke="#faf8f1"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
        </svg>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[0.6rem] text-paper/45">
          <span className="inline-flex items-center gap-2">
            <Globe2 className="size-3.5 text-lime" />
            Proyección ortográfica centrada en América
          </span>
          <span className="inline-flex items-center gap-3">
            {[
              { color: "#f2c94c", label: "Alta" },
              { color: "#9acb78", label: "Media" },
              { color: "#67b7d1", label: "Emergente" },
            ].map((item) => (
              <span key={item.label} className="inline-flex items-center gap-1.5">
                <span
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                {item.label}
              </span>
            ))}
          </span>
        </div>
      </div>

      {/* Data panel */}
      <div>
        <div className="hidden lg:block">
          <p className="text-[0.62rem] font-semibold tracking-[0.22em] text-lime uppercase">
            Huella regional
          </p>
          <h2 className="mt-4 font-display text-3xl leading-[1.05] font-medium tracking-tight text-paper sm:text-4xl lg:text-[2.9rem]">
            Una red que también se lee en el mapa.
          </h2>
        </div>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-paper/60">
          Cada punto es un trabajo presentado, una tesis o una experiencia territorial. La
          conferencia ya no ocurre en dos países: ocurre en toda América.
        </p>

        <div className="mt-7 flex flex-wrap items-end gap-x-10 gap-y-4 border-y border-paper/10 py-5">
          <div>
            <p className="font-display text-4xl leading-none font-medium text-paper">
              {totalContributions}
            </p>
            <p className="mt-1.5 text-[0.62rem] text-paper/45">contribuciones registradas</p>
          </div>
          <div>
            <p className="font-display text-4xl leading-none font-medium text-paper">
              {countryContributions.length}
            </p>
            <p className="mt-1.5 text-[0.62rem] text-paper/45">países participantes</p>
          </div>
          <div>
            <p className="font-display text-4xl leading-none font-medium text-lime">2021—26</p>
            <p className="mt-1.5 text-[0.62rem] text-paper/45">seis ediciones</p>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between">
            <p className="text-[0.58rem] font-semibold tracking-[0.16em] text-paper/40 uppercase">
              Países con más contribuciones
            </p>
            <span className="text-[0.55rem] text-paper/30">Muestra 2021—2026</span>
          </div>

          <ul className="mt-3 space-y-0.5">
            {topCountries.map((country, index) => {
              const isActive = country.id === active.id;
              return (
                <li key={country.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(country.id)}
                    onMouseEnter={() => setHoveredId(country.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className={`group grid w-full grid-cols-[1.4rem_5.2rem_1fr_2rem] items-center gap-2 rounded-lg px-2 py-2 text-left transition-colors ${
                      isActive ? "bg-paper/[0.07]" : "hover:bg-paper/[0.04]"
                    }`}
                  >
                    <span className="text-[0.55rem] tabular-nums text-paper/30">
                      0{index + 1}
                    </span>
                    <span
                      className={`truncate text-xs font-medium ${
                        isActive ? "text-lime" : "text-paper/80"
                      }`}
                    >
                      {country.name}
                    </span>
                    <span className="h-1 overflow-hidden rounded-full bg-paper/10">
                      <span
                        className="block h-full rounded-full"
                        style={{
                          width: `${Math.round((country.contributions / maxContributions) * 100)}%`,
                          backgroundColor: markerColor(country.contributions),
                        }}
                      />
                    </span>
                    <span className="text-right text-[0.62rem] font-semibold tabular-nums text-paper/70">
                      {country.contributions}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-4">
            <p className="text-[0.55rem] font-semibold tracking-[0.16em] text-paper/35 uppercase">
              Otros países
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {countryContributions.slice(6).map((country) => {
                const isActive = country.id === active.id;
                return (
                  <button
                    key={country.id}
                    type="button"
                    onClick={() => setSelectedId(country.id)}
                    onMouseEnter={() => setHoveredId(country.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className={`rounded-full border px-2.5 py-1 text-[0.58rem] font-medium transition-colors ${
                      isActive
                        ? "border-lime/40 bg-lime/10 text-lime"
                        : "border-paper/10 text-paper/55 hover:border-paper/25 hover:text-paper/85"
                    }`}
                  >
                    {country.name}
                    <span className="ml-1.5 tabular-nums opacity-50">
                      {country.contributions}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-paper/10 bg-paper/[0.04] p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[0.56rem] tracking-[0.14em] text-paper/35 uppercase">
                {active.id === selectedId ? "País seleccionado" : "Explorando"}
              </p>
              <p className="mt-1 font-display text-xl font-medium text-paper">{active.name}</p>
            </div>
            <span className="rounded-full bg-lime/15 px-2.5 py-1 text-[0.6rem] font-semibold text-lime">
              {active.contributions} contribuciones
            </span>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {active.topics.map((topic) => (
              <span
                key={topic}
                className="rounded-full border border-paper/10 px-2 py-0.5 text-[0.55rem] text-paper/55"
              >
                {topic}
              </span>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between gap-2 border-t border-paper/10 pt-3">
            <p className="text-[0.55rem] text-paper/35">
              {active.universities.join(" · ")}
            </p>
            <a
              href="/conferencia#lineas"
              className="inline-flex items-center gap-1 text-[0.58rem] font-semibold text-lime hover:underline"
            >
              Ver líneas <ArrowUpRight className="size-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
