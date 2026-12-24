import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Reveal, TextReveal } from "@/components/reveal";
import { ConferenciaHero } from "@/components/conferencia-hero";
import {
  ArrowUpRight,
  Download,
  FileText,
  PlayCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "VII Conferencia Internacional CIAS 2027",
  description:
    "VII Conferencia Internacional América Sustentable, 20 y 21 de octubre de 2027. Formato híbrido entre Chile y México. Convocatoria, fechas, líneas temáticas y programa.",
};

const subnav = [
  { label: "Sobre", href: "#sobre" },
  { label: "Fechas", href: "#fechas" },
  { label: "Líneas", href: "#lineas" },
  { label: "Programa", href: "#programa" },
];

const stats = [
  { value: "6", label: "ediciones realizadas" },
  { value: "27+", label: "universidades en red" },
  { value: "10.700", label: "personas vinculadas" },
  { value: "9", label: "líneas de investigación" },
];

const lines = [
  { n: "01", title: "Sustentabilidad y medio ambiente", desc: "Evaluación, política y gestión de recursos naturales." },
  { n: "02", title: "Una Salud · One Health", desc: "Salud humana, animal y ecosistémica como un solo sistema." },
  { n: "03", title: "Innovación científica y tecnológica", desc: "Transferencia, escalamiento y soluciones aplicadas." },
  { n: "04", title: "Economía circular", desc: "Diseño, valorización de residuos y modelos circulares." },
  { n: "05", title: "Energías renovables", desc: "Generación, almacenamiento y transición energética." },
  { n: "06", title: "Ingeniería ambiental", desc: "Agua, aire, suelos y procesos productivos." },
  { n: "07", title: "Responsabilidad social", desc: "Ética, comunidades y valor compartido." },
  { n: "08", title: "Internacionalización y cooperación académica", desc: "Redes, movilidad y proyectos conjuntos." },
  { n: "09", title: "Restauración ambiental y desarrollo regional sostenible", desc: "Territorio, resiliencia y recuperación de ecosistemas." },
];

export default function ConferenciaPage() {
  return (
    <>
      {/* Hero */}
      <section className="grain relative overflow-hidden border-b border-line/70 bg-cream/30">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-24 -left-20 size-[26rem] rounded-full bg-paper/80 blur-3xl" />
          <div className="absolute right-0 bottom-0 size-[22rem] rounded-full bg-sage/50 blur-3xl" />
          <div className="hero-grid absolute inset-0" />
        </div>
        <div className="relative mx-auto w-full max-w-7xl px-5 pt-10 pb-16 lg:px-8 lg:pt-14 lg:pb-20">
          <nav aria-label="Migas de pan" className="flex items-center gap-2 text-xs text-muted">
            <Link href="/" className="hover:text-ink">Inicio</Link>
            <span className="text-line">/</span>
            <span className="text-ink-soft">Conferencia</span>
          </nav>

          <ConferenciaHero />
        </div>
      </section>

      {/* Subnav */}
      <div className="sticky top-[calc(4.5rem+3px)] z-30 border-b border-line/70 bg-paper/85 backdrop-blur-xl">
        <div className="no-scrollbar mx-auto flex w-full max-w-7xl gap-1 overflow-x-auto px-5 py-2.5 lg:px-8">
          {subnav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium text-ink-soft transition-colors hover:bg-cream hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="relative border-b border-line/70 bg-paper/60">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-2 divide-x divide-line/70 px-5 lg:grid-cols-4 lg:px-8">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.06} y={14}>
              <div className="px-4 py-7 first:pl-0 sm:px-8 lg:py-8">
                <p className="font-display text-3xl font-normal tracking-[-0.02em] text-ink sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs tracking-wide text-muted">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Sobre */}
      <section id="sobre" className="mx-auto w-full max-w-7xl scroll-mt-32 px-5 py-20 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
          <div>
            <TextReveal>
              <p className="text-2xs font-semibold tracking-[0.22em] text-moss uppercase">
                Sobre la conferencia
              </p>
            </TextReveal>
            <TextReveal delay={0.05}>
              <h2 className="mt-4 max-w-xl font-display text-3xl leading-[1.12] font-normal tracking-[-0.02em] text-ink sm:text-4xl">
                El evento sostiene una{" "}
                <span className="font-semibold text-moss italic">comunidad científica para la ciencia aplicada</span>.
              </h2>
            </TextReveal>
            <TextReveal delay={0.1}>
            <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-ink-soft">
              <p>
                La Conferencia Internacional América Sustentable (CIAS) nació en 2021 como una
                actividad de networking académico. Con los años evolucionó a un evento anual híbrido,
                con sedes simultáneas en Chile y México y transmisión abierta.
              </p>
              <p>
                Su propósito es fortalecer la cooperación regional y promover investigaciones y
                soluciones que enfrenten los desafíos ambientales y sociales de América Latina. Desde
                2024, los trabajos seleccionados se publican en una edición especial de revista
                indexada en Scopus y SciELO.
              </p>
            </div>
            </TextReveal>
          </div>

          <Reveal y={20} blur={false} className="rounded-[1.75rem] border border-line/70 bg-cream/40 p-6 sm:p-8">
            <p className="text-2xs font-semibold tracking-[0.2em] text-muted uppercase">
              Trayectoria
            </p>
            <ol className="mt-6 space-y-5">
              {[
                { year: "2021", text: "Primera edición virtual. Networking y difusión científica." },
                { year: "2024", text: "Publicación de trabajos en revista indexada Scopus / SciELO." },
                { year: "2025", text: "Primer formato híbrido: UST Santiago y UACJ Ciudad Juárez." },
                { year: "2026", text: "Se incorporan UNAB y UABC a la organización del evento." },
                { year: "2027", text: "VII edición: 20 y 21 de octubre." },
              ].map((item, index, items) => (
                <li key={item.year} className="relative flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className={`grid size-8 shrink-0 place-items-center rounded-full text-2xs font-bold ${index === items.length - 1 ? "bg-forest text-lime" : "border border-line/70 bg-white/60 text-ink-soft"}`}>
                      {item.year.slice(2)}
                    </span>
                    {index < items.length - 1 && <span className="mt-1 w-px flex-1 bg-line" />}
                  </div>
                  <div className="pb-1">
                    <p className="font-display text-lg leading-none font-normal text-ink">{item.year}</p>
                    <p className="mt-1.5 text-sm leading-[1.7] text-ink-soft">{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Líneas */}
      <section id="lineas" className="mx-auto w-full max-w-7xl scroll-mt-32 px-5 py-20 lg:px-8 lg:py-24">
        <TextReveal>
          <div className="max-w-2xl">
            <p className="text-2xs font-semibold tracking-[0.22em] text-moss uppercase">
              Líneas de investigación
            </p>
            <h2 className="mt-3 font-display text-3xl font-normal tracking-[-0.02em] text-ink sm:text-4xl">
              Nueve campos, una <span className="font-semibold text-moss italic">conversación</span>.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-muted">
              Las propuestas deben declarar la línea temática en la que se inscriben. La diversidad
              disciplinar es parte del diseño del encuentro.
            </p>
          </div>
        </TextReveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {lines.map((line, index) => (
            <Reveal key={line.n} delay={(index % 3) * 0.06} className="h-full">
              <div className="group h-full rounded-[1.5rem] border border-line/70 bg-white/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-line hover:bg-white hover:shadow-soft">
                <div className="flex items-start justify-between">
                  <span className="font-display text-sm text-moss/60 italic">{line.n}</span>
                  <ArrowUpRight className="size-4 text-line transition-colors group-hover:text-moss" />
                </div>
                <h3 className="mt-5 font-display text-lg leading-snug font-normal text-ink">
                  {line.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.7] text-muted">{line.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Programa */}
      <section id="programa" className="scroll-mt-32 border-y border-line/70 bg-cream/30">
        <div className="mx-auto w-full max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <div className="grid gap-5 lg:grid-cols-2">
            <Reveal y={18} blur={false} className="flex flex-col justify-between rounded-[1.75rem] border border-line/70 bg-white/60 p-7 sm:p-9">
              <div>
                <span className="grid size-11 place-items-center rounded-xl bg-sage text-forest">
                  <FileText className="size-5" />
                </span>
                <p className="mt-6 text-2xs font-semibold tracking-[0.2em] text-muted uppercase">
                  Programa oficial
                </p>
                <h3 className="mt-2 font-display text-2xl font-normal text-ink">
                  Programa VII CIAS 2027
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                  Descarga el documento con horarios, sesiones, expositores y sedes. Publicación
                  oficial: 15 de octubre de 2027.
                </p>
              </div>
              <a
                href="https://www.americasustentable.cl/programa"
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-ink/15 px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-cream"
              >
                <Download className="size-4" /> Descargar programa <ArrowUpRight className="size-3.5" />
              </a>
            </Reveal>

            <Reveal delay={0.08} y={18} blur={false} className="grain relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] bg-forest p-7 text-paper sm:p-9">
              <div className="absolute -top-10 -right-10 size-40 rounded-full border border-paper/10" aria-hidden="true" />
              <div>
                <span className="grid size-11 place-items-center rounded-xl bg-paper/10 text-lime">
                  <PlayCircle className="size-5" />
                </span>
                <p className="mt-6 text-2xs font-semibold tracking-[0.2em] text-lime uppercase">
                  Seminario de lanzamiento
                </p>
                <h3 className="mt-2 font-display text-2xl font-normal">19 de agosto de 2027</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-paper/65">
                  UST Santiago de Chile. El streaming se transmite por el canal oficial de YouTube
                  @americasustentable.
                </p>
              </div>
              <a
                href="https://www.youtube.com/@americasustentable"
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-lime px-5 py-3 text-sm font-semibold text-forest-deep transition-colors hover:bg-lime-deep"
              >
                Ver transmisión <ArrowUpRight className="size-3.5" />
              </a>
            </Reveal>
          </div>

          <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-[1.5rem] border border-line/70 bg-white/60 px-6 py-5 sm:flex-row sm:items-center">
            <p className="text-sm leading-[1.7] text-muted">
              ¿Necesitas el archivo de la convocatoria en PDF? Incluye reglas, líneas y costos.
            </p>
            <a
              href="https://econferencias.uacj.mx/ocs/public/conferences/56/2026/CAS_Convocatoria2026.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-forest hover:text-moss"
            >
              <FileText className="size-3.5" /> Convocatoria en PDF <ArrowUpRight className="size-3" />
            </a>
          </div>
        </div>
      </section>

      {/* Organizan */}
      <section className="border-t border-line/70 bg-cream/30">
        <div className="mx-auto w-full max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <Reveal y={18} blur={false} className="mx-auto max-w-3xl text-center">
            <p className="text-2xs font-semibold tracking-[0.22em] text-moss uppercase">
              Organizan
            </p>
            <h2 className="mt-3 font-display text-3xl font-normal tracking-[-0.02em] text-ink">
              Universidades coorganizadoras
            </h2>
            <div className="mx-auto mt-7 grid max-w-2xl grid-cols-2 gap-3">
              {[
                { short: "UST", name: "Universidad Santo Tomás · Chile", src: "/brand/ust.png", width: 166, height: 232 },
                { short: "UNAB", name: "Universidad Andrés Bello · Chile", src: "/brand/unab.png", width: 265, height: 227 },
                { short: "UACJ", name: "Universidad Autónoma de Ciudad Juárez · México", src: "/brand/uacj.png", width: 139, height: 228 },
                { short: "UABC", name: "Universidad Autónoma de Baja California · México", src: "/brand/uabc.png", width: 158, height: 233 },
              ].map((org) => (
                <div key={org.short} className="flex flex-col items-center rounded-xl border border-line/70 bg-white/70 p-4 text-center">
                  <div className="flex h-16 items-center justify-center">
                    <Image
                      src={org.src}
                      alt={org.name}
                      width={org.width}
                      height={org.height}
                      loading="eager"
                      className="max-h-16 w-auto object-contain"
                    />
                  </div>
                  <p className="mt-4 text-2xs leading-snug font-medium text-muted">{org.name}</p>
                </div>
              ))}
            </div>
          </Reveal>

        </div>
      </section>

    </>
  );
}
