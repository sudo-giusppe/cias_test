import Link from "next/link";
import Image from "next/image";
import { GlobeAmericas } from "@/components/globe-americas";
import { ThreeTslLogo } from "@/components/three-tsl-logo";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  GraduationCap,
  Leaf,
  Recycle,
  Sparkles,
} from "lucide-react";

const stats = [
  { value: "6", label: "ediciones realizadas" },
  { value: "27+", label: "universidades en red" },
  { value: "10.700", label: "personas vinculadas" },
  { value: "9", label: "líneas de investigación" },
];

const pillars = [
  {
    number: "01",
    href: "/conferencia",
    icon: CalendarDays,
    label: "Conferencia",
    title: "CIAS 2027",
    description:
      "El encuentro científico anual de la red. Investigación, publicación indexada y cooperación entre Chile y México.",
    features: ["20 y 21 de octubre de 2027", "9 líneas temáticas", "Edición especial Scopus / SciELO"],
    cta: "Ver convocatoria",
    accent: "bg-forest text-paper",
    iconBg: "bg-paper/10 text-lime",
    featureColor: "text-paper/70",
    border: "border-forest",
  },
  {
    number: "02",
    href: "/cursos",
    icon: GraduationCap,
    label: "Formación",
    title: "Cursos",
    description:
      "Capacitación aplicada para profesionales que necesitan convertir la política ambiental en decisiones técnicas.",
    features: ["Ley REP y economía circular", "Análisis de ciclo de vida", "Certificación por curso"],
    cta: "Explorar catálogo",
    accent: "bg-cream text-ink",
    iconBg: "bg-[#0fa9d3] text-white",
    featureColor: "text-ink-soft",
    border: "border-line",
  },
  {
    number: "03",
    href: "/gestion",
    icon: Recycle,
    label: "Plataforma",
    title: "Software",
    description:
      "Sistema de gestión sustentable: cumplimiento REP, inventario de ciclo de vida, riesgos y respuesta humanitaria.",
    features: ["Trazabilidad Ley 20.920", "openLCA y matriz de riesgo", "Compliance y auditoría"],
    cta: "Abrir demo",
    accent: "bg-sage text-forest-deep",
    iconBg: "bg-[#e0a03a] text-forest-deep",
    featureColor: "text-forest/75",
    border: "border-sage",
  },
];

const news = [
  {
    tag: "Convocatoria",
    chip: "bg-[#f7edc9] text-[#7a5a12]",
    date: "01 jun 2027",
    title: "Recepción de resúmenes abierta para la VII CIAS",
    href: "/conferencia#participacion",
  },
  {
    tag: "Nuevo curso",
    chip: "bg-[#dcecf1] text-[#1f6a85]",
    date: "15 jul 2026",
    title: "Análisis de ciclo de vida con openLCA, cohorte agosto",
    href: "/cursos",
  },
  {
    tag: "Plataforma",
    chip: "bg-[#e4efdf] text-[#2d5f34]",
    date: "Demo",
    title: "Módulo de gestión humanitaria y continuidad operativa",
    href: "/gestion",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="grain relative overflow-hidden bg-paper">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative mx-auto grid w-full max-w-7xl gap-16 px-5 pt-14 pb-20 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:px-8 lg:pt-24 lg:pb-28">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/80 px-3 py-1.5 text-[0.65rem] font-semibold tracking-[0.18em] text-moss uppercase">
              <Sparkles className="size-3.5" />
              Red académica desde 2021
            </div>

            <h1 className="mt-6 max-w-2xl font-display text-[2.9rem] leading-[0.98] font-medium tracking-tight text-ink sm:text-6xl lg:text-[4.4rem]">
              La sustentabilidad se{" "}
              <span className="italic text-moss">investiga</span>, se enseña y se{" "}
              <span className="relative whitespace-nowrap">
                gestiona
                <svg
                  viewBox="0 0 220 12"
                  className="absolute -bottom-1 left-0 w-full text-lime-deep"
                  aria-hidden="true"
                  preserveAspectRatio="none"
                >
                  <path d="M2 9c55-5 120-6 216-3" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
                </svg>
              </span>
              .
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
              Una red latinoamericana que conecta investigación, formación y herramientas de
              gestión para responder a los desafíos ambientales y sociales de la región.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/conferencia"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-moss"
              >
                Explorar la conferencia
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/gestion"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 bg-transparent px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink/40 hover:bg-cream"
              >
                <Recycle className="size-4" />
                Probar la plataforma
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="text-[0.6rem] font-semibold tracking-[0.16em] text-muted uppercase">
                Organizan
              </span>
              <div className="flex flex-wrap items-center gap-5">
                {[
                  { src: "/brand/ust.png", alt: "Universidad Santo Tomás", width: 166, height: 232 },
                  { src: "/brand/uacj.png", alt: "Universidad Autónoma de Ciudad Juárez", width: 139, height: 228 },
                  { src: "/brand/uabc.png", alt: "Universidad Autónoma de Baja California", width: 158, height: 233 },
                  { src: "/brand/unab.png", alt: "Universidad Andrés Bello", width: 265, height: 227 },
                ].map((org) => (
                  <Image
                    key={org.src}
                    src={org.src}
                    alt={org.alt}
                    width={org.width}
                    height={org.height}
                    loading="eager"
                    className="h-12 w-auto object-contain opacity-85 transition-opacity hover:opacity-100"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* TSL particle logo */}
          <ThreeTslLogo />
        </div>

        {/* Stats */}
        <div className="relative border-y border-line bg-cream/60">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-2 divide-x divide-line px-5 lg:grid-cols-4 lg:px-8">
            {stats.map((stat) => (
              <div key={stat.label} className="px-4 py-7 first:pl-0 sm:px-8 lg:py-8">
                <p className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-[0.7rem] tracking-wide text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="mx-auto w-full max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-[0.65rem] font-semibold tracking-[0.22em] text-moss uppercase">
              Una red, tres funciones
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] font-medium tracking-tight text-ink sm:text-5xl">
              Del paper a la operación.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Cada línea de trabajo alimenta a las otras: lo que se investiga se enseña y se convierte
            en herramientas para organizaciones.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Link
                key={pillar.href}
                href={pillar.href}
                className={`group relative flex flex-col rounded-[1.5rem] border p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-38px_rgba(19,37,31,0.5)] sm:p-8 ${pillar.accent} ${pillar.border}`}
              >
                <div className="flex items-start justify-between">
                  <span className={`grid size-12 place-items-center rounded-2xl ${pillar.iconBg}`}>
                    <Icon className="size-5" />
                  </span>
                  <span className="font-display text-sm italic opacity-40">{pillar.number}</span>
                </div>

                <p className="mt-7 text-[0.62rem] font-semibold tracking-[0.2em] uppercase opacity-55">
                  {pillar.label}
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium tracking-tight">
                  {pillar.title}
                </h3>
                <p className={`mt-3 text-sm leading-relaxed ${pillar.featureColor}`}>
                  {pillar.description}
                </p>

                <ul className={`mt-7 space-y-2.5 border-t border-current/10 pt-5 text-[0.8rem] ${pillar.featureColor}`}>
                  {pillar.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2.5">
                      <Leaf className="size-3.5 shrink-0 opacity-60" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold">
                  {pillar.cta}
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Regional map */}
      <section className="relative overflow-hidden bg-forest-deep">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(110,171,93,0.14),transparent_45%),radial-gradient(circle_at_85%_75%,rgba(15,169,211,0.1),transparent_40%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <GlobeAmericas />
        </div>
      </section>

      {/* News */}
      <section className="border-t border-line bg-cream/40">
        <div className="mx-auto w-full max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-[0.65rem] font-semibold tracking-[0.22em] text-moss uppercase">
                Actualidad
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                Lo que viene
              </h2>
            </div>
            <Link
              href="/conferencia"
              className="hidden items-center gap-1.5 text-sm font-semibold text-forest hover:text-moss sm:inline-flex"
            >
              Ver todo <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {news.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-paper p-6 transition-colors hover:border-moss/40 hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between text-[0.62rem] tracking-wide">
                    <span className={`rounded-full px-2.5 py-1 font-semibold uppercase ${item.chip}`}>
                      {item.tag}
                    </span>
                    <span className="text-muted">{item.date}</span>
                  </div>
                  <h3 className="mt-6 font-display text-xl leading-snug font-medium text-ink transition-colors group-hover:text-moss">
                    {item.title}
                  </h3>
                </div>
                <span className="mt-8 inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
                  Leer más <ArrowUpRight className="size-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto w-full max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col items-start justify-between gap-8 rounded-[2rem] border border-line bg-sand/60 p-8 sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-[0.65rem] font-semibold tracking-[0.22em] text-clay uppercase">
              Forma parte
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight font-medium tracking-tight text-ink sm:text-4xl">
              Súmate a la red que conecta investigación y acción.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
              Postula a la VII CIAS, inscríbete en un curso o explora el software de gestión
              sustentable.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/conferencia#registro"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-moss"
            >
              Postular ahora <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/cursos"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-paper"
            >
              Ver cursos
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
