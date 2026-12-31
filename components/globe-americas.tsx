"use client";

import { useState } from "react";
import Image from "next/image";
import { geoCentroid, geoGraticule10, geoOrthographic, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { FeatureCollection, Geometry } from "geojson";
import type { GeometryCollection, Topology } from "topojson-specification";
import world from "world-atlas/countries-110m.json";
import {
  participatingCountries,
  type ParticipationTier,
} from "@/lib/countries";

const topology = world as unknown as Topology<{ countries: GeometryCollection }>;
const countries = feature(
  topology,
  topology.objects.countries,
) as unknown as FeatureCollection<Geometry, { name: string }>;

const projection = geoOrthographic()
  .translate([300, 300])
  .scale(240)
  .rotate([78, 3, 0])
  .clipAngle(90);

const path = geoPath(projection);
const graticulePath = path(geoGraticule10()) ?? "";
const participatingById = new Map(
  participatingCountries.map((country) => [country.id, country]),
);

const tierColor: Record<ParticipationTier, string> = {
  Alta: "#f2c94c",
  Media: "#9acb78",
  Emergente: "#67b7d1",
};

const labelPlacement: Record<
  string,
  { x: number; y: number; anchor: "start" | "middle" | "end" }
> = {
  "484": { x: 160, y: 162, anchor: "end" },
  "188": { x: 232, y: 205, anchor: "end" },
  "591": { x: 238, y: 276, anchor: "end" },
  "218": { x: 216, y: 326, anchor: "end" },
  "170": { x: 392, y: 246, anchor: "start" },
  "076": { x: 472, y: 340, anchor: "start" },
  "152": { x: 412, y: 470, anchor: "start" },
};

const countryShapes = countries.features.map((country) => ({
  id: String(country.id),
  name: country.properties.name,
  d: path(country) ?? "",
  participating: participatingById.get(String(country.id)),
}));

const markers = participatingCountries
  .map((country) => {
    const shape = countries.features.find(
      (item) => String(item.id) === country.id,
    );
    if (!shape) return null;
    const point = projection(geoCentroid(shape));
    if (!point) return null;
    // Redondea para evitar diferencias de coma flotante entre servidor y cliente.
    const rounded: [number, number] = [
      Number(point[0].toFixed(2)),
      Number(point[1].toFixed(2)),
    ];
    return { ...country, point: rounded };
  })
  .filter((marker): marker is NonNullable<typeof marker> => marker !== null);

export function GlobeAmericas() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="mx-auto w-full max-w-[32rem]">
        <svg
          viewBox="0 0 600 600"
          className="h-auto w-full drop-shadow-[0_30px_50px_rgba(0,0,0,0.35)]"
          role="img"
          aria-label="Globo centrado en América con los países participantes: Chile, México, Colombia, Panamá, Brasil, Ecuador y Costa Rica"
        >
          <defs>
            <radialGradient id="globe-ocean" cx="38%" cy="32%" r="72%">
              <stop offset="0%" stopColor="#1d4a32" />
              <stop offset="58%" stopColor="#143a26" />
              <stop offset="100%" stopColor="#0a2417" />
            </radialGradient>
            <radialGradient id="globe-shine" cx="32%" cy="24%" r="62%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.14" />
              <stop offset="55%" stopColor="#ffffff" stopOpacity="0.02" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <clipPath id="globe-clip">
              <circle cx="300" cy="300" r="240" />
            </clipPath>
          </defs>

          <circle cx="300" cy="300" r="240" fill="url(#globe-ocean)" />

          <g clipPath="url(#globe-clip)">
            <path
              d={graticulePath}
              fill="none"
              stroke="#f2c94c"
              strokeOpacity="0.16"
              strokeWidth="0.85"
            />

            {countryShapes.map((shape) => {
              if (!shape.d) return null;
              const isHovered = shape.id === hoveredId;
              return (
                <path
                  key={shape.id}
                  d={shape.d}
                  fill={
                    shape.participating
                      ? isHovered
                        ? "#7fb764"
                        : "#4d8056"
                      : isHovered
                        ? "#2b563c"
                        : "#1f4630"
                  }
                  stroke={isHovered ? "#f3efe4" : "#0b2416"}
                  strokeWidth={isHovered ? "1" : "0.6"}
                  className="cursor-pointer transition-colors duration-200"
                  onMouseEnter={() => setHoveredId(shape.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <title>{shape.name}</title>
                </path>
              );
            })}

            {markers.map((marker) => {
              const placement = labelPlacement[marker.id];
              const color = tierColor[marker.tier];
              const [x, y] = marker.point;

              const isHovered = marker.id === hoveredId;

              return (
                <g key={marker.id}>
                  {placement && (
                    <line
                      x1={x}
                      y1={y}
                      x2={placement.x}
                      y2={placement.y}
                      stroke={color}
                      strokeOpacity={isHovered ? "0.95" : "0.5"}
                      strokeWidth={isHovered ? "1.3" : "0.9"}
                    />
                  )}
                  <circle
                    cx={x}
                    cy={y}
                    r={isHovered ? "5.5" : "4"}
                    fill={color}
                    stroke={isHovered ? "#f3efe4" : "#0b2416"}
                    strokeWidth={isHovered ? "1.8" : "1.4"}
                    className="cursor-pointer transition-all duration-200"
                    onMouseEnter={() => setHoveredId(marker.id)}
                    onMouseLeave={() => setHoveredId(null)}
                  >
                    <title>{`${marker.name}: ${marker.contributions} contribuciones`}</title>
                  </circle>
                  {placement && (
                    <text
                      x={placement.x}
                      y={placement.y + 4}
                      textAnchor={placement.anchor}
                      fill="#f3efe4"
                      fontSize="12"
                      fontWeight="600"
                      fontFamily="var(--font-manrope), system-ui, sans-serif"
                      pointerEvents="none"
                    >
                      {marker.name}
                    </text>
                  )}
                </g>
              );
            })}
          </g>

          <circle
            cx="300"
            cy="300"
            r="240"
            fill="url(#globe-shine)"
            pointerEvents="none"
          />
          <circle
            cx="300"
            cy="300"
            r="240"
            fill="none"
            stroke="#f3efe4"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
        </svg>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-2xs text-paper/60">
          {(["Alta", "Media", "Emergente"] as const).map((tier) => (
            <span key={tier} className="inline-flex items-center gap-2">
              <span
                className="size-2 rounded-full"
                style={{ backgroundColor: tierColor[tier] }}
              />
              {tier}
            </span>
          ))}
        </div>
      </div>

        <div className="mx-auto w-full max-w-md lg:max-w-lg">
          <p className="text-2xs font-semibold tracking-[0.22em] text-lime uppercase">
            Huella regional
          </p>
          <h2 className="mt-4 font-display text-4xl leading-[1.04] font-normal tracking-[-0.02em] text-paper sm:text-5xl lg:text-[3.4rem]">
            Una red que también se lee en el{" "}
            <span className="font-semibold text-lime italic">mapa</span>.
          </h2>

          <div className="mt-9 flex flex-wrap items-center gap-3 border-t border-paper/10 pt-7">
            {participatingCountries.map((country) => (
              <button
                key={country.id}
                type="button"
                onMouseEnter={() => setHoveredId(country.id)}
                onMouseLeave={() => setHoveredId(null)}
                aria-label={country.name}
                title={`${country.name} · ${country.tier}`}
                className={`cursor-pointer rounded-[3px] transition-transform duration-200 hover:-translate-y-0.5 ${
                  hoveredId === country.id ? "-translate-y-0.5 scale-110" : ""
                }`}
              >
                <Image
                  src={country.flag}
                  alt=""
                  width={36}
                  height={24}
                  aria-hidden="true"
                  className="h-5 w-8 rounded-[2px] object-cover shadow-sm ring-1 ring-paper/15"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
