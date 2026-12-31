import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, Check, Globe2, Users } from "lucide-react";
import { Reveal, TextReveal } from "@/components/reveal";
import { RallyOrbit } from "@/components/rally/rally-orbit";
import { RallyTimeline } from "@/components/rally/rally-timeline";
import { RallyAccordion } from "@/components/rally/rally-accordion";
import { RallySpotlightCard } from "@/components/rally/rally-spotlight-card";
import { RallyIcon } from "@/components/rally/rally-icon";
import {
  rallyBases,
  rallyCriteria,
  rallyFaqs,
  rallyStats,
  rallySteps,
  rallySubnav,
} from "@/lib/rally";

export const metadata: Metadata = {
  title: "Rally Sustentable 2027",
  description:
    "Bases, fechas, entregables y criterios de evaluación del Rally Sustentable 2027 de la Conferencia Internacional América Sustentable.",
};

const quickFacts = [
  { label: "Formato", value: "Competencia estudiantil de innovación abierta" },
  { label: "Proceso", value: "Del 18 de agosto al 21 de octubre de 2027" },
  { label: "Equipos", value: "1 a 5 estudiantes de cualquier disciplina" },
  { label: "Entrega", value: "Video pitch de hasta 2 minutos" },
  { label: "Idioma", value: "Español" },
];

export default function RallyPage() {
  return (
    <>
      {/* Hero */}
      <section className="grain relative overflow-hidden border-b border-line/70 bg-cream/30">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-24 -left-20 size-[28rem] rounded-full bg-paper/80 blur-3xl" />
          <div className="absolute right-0 bottom-0 size-[24rem] rounded-full bg-sage/60 blur-3xl" />
          <div className="absolute top-1/3 right-1/3 size-[18rem] rounded-full bg-lime/10 blur-3xl" />
          <div className="hero-grid absolute inset-0" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-5 pt-10 pb-16 lg:px-8 lg:pt-14 lg:pb-20">
          <nav aria-label="Migas de pan" className="flex items-center gap-2 text-xs text-muted">
            <Link href="/" className="hover:text-ink">
              Inicio
            </Link>
            <span className="text-line">/</span>
            <Link href="/conferencia" className="hover:text-ink">
              Conferencia
            </Link>
            <span className="text-line">/</span>
            <span className="text-ink-soft">Rally Sustentable</span>
          </nav>

          <div className="mt-10 grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16">
            <div>
              <TextReveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-line/70 bg-white/60 px-3.5 py-1.5 text-2xs font-semibold tracking-[0.18em] text-moss uppercase backdrop-blur">
                  <span className="size-1.5 rounded-full bg-lime-deep" />
                  Rally Sustentable · Edición 2027
                </div>
              </TextReveal>

              <TextReveal delay={0.06}>
                <h1 className="mt-6 max-w-3xl font-display text-[2.9rem] leading-[1.02] font-normal tracking-[-0.02em] text-ink sm:text-6xl lg:text-[4rem]">
                  Rally{" "}
                  <span className="font-semibold text-moss italic">Sustentable</span>{" "}
                  2027
                </h1>
              </TextReveal>

              <TextReveal delay={0.12}>
                <p className="mt-7 max-w-xl text-[15px] leading-[1.75] text-ink-soft sm:text-base">
                  Una competencia estudiantil de innovación abierta para convertir ideas en
                  soluciones sustentables frente a desafíos reales de América Latina.
                </p>
              </TextReveal>

              <TextReveal delay={0.16}>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link
                    href="/conferencia/registro-equipos"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-paper shadow-[0_18px_40px_-24px_rgba(20,53,30,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-moss"
                  >
                    Registrar equipo
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <a
                    href="#bases"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white/50 px-6 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/25 hover:bg-white"
                  >
                    Explorar las bases
                  </a>
                </div>
              </TextReveal>

              <TextReveal delay={0.2}>
                <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs text-ink-soft sm:text-sm">
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays className="size-4 text-moss" />
                    18 ago — 21 oct 2027
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Users className="size-4 text-moss" />
                    1 a 5 integrantes
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Globe2 className="size-4 text-moss" />
                    América Latina
                  </span>
                </div>
              </TextReveal>
            </div>

            <Reveal delay={0.12} y={22} blur={false}>
              <RallyOrbit />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Subnav */}
      <div className="sticky top-[calc(4.5rem+3px)] z-30 border-b border-line/70 bg-paper/85 backdrop-blur-xl">
        <div className="no-scrollbar mx-auto flex w-full max-w-7xl gap-1 overflow-x-auto px-5 py-2.5 lg:px-8">
          {rallySubnav.map((item) => (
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
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 divide-y divide-line/70 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:px-8">
          {rallyStats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.06} y={14}>
              <div className="px-0 py-6 sm:px-8 sm:first:pl-0">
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
      <section
        id="sobre"
        className="mx-auto w-full max-w-7xl scroll-mt-32 px-5 py-20 lg:px-8 lg:py-24"
      >
        <div className="grid gap-12 lg:grid-cols-[1fr_0.82fr] lg:gap-20">
          <div>
            <TextReveal>
              <p className="text-2xs font-semibold tracking-[0.22em] text-moss uppercase">
                La competencia
              </p>
            </TextReveal>
            <TextReveal delay={0.05}>
              <h2 className="mt-4 max-w-xl font-display text-3xl leading-[1.12] font-normal tracking-[-0.02em] text-ink sm:text-4xl">
                Ideas estudiantes, soluciones{" "}
                <span className="font-semibold text-moss italic">reales</span>.
              </h2>
            </TextReveal>
            <TextReveal delay={0.1}>
              <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-ink-soft">
                <p>
                  El Rally Sustentable 2027 es una competencia estudiantil de innovación abierta
                  que invita a equipos de toda América Latina a diseñar soluciones sustentables
                  para problemas reales. Su formato se inspira en el modelo del Rally
                  Latinoamericano de Innovación y lo adapta al contexto de la VII Conferencia
                  Internacional América Sustentable.
                </p>
                <p>
                  Durante el proceso, los equipos se organizan, eligen un desafío y transforman
                  una idea en una propuesta concreta que presentan mediante un video pitch. Las
                  propuestas se evalúan con criterios de innovación, impacto social,
                  sustentabilidad, viabilidad técnica y calidad de presentación.
                </p>
              </div>
            </TextReveal>
          </div>

          <Reveal
            y={20}
            blur={false}
            className="rounded-[1.75rem] border border-line/70 bg-white/60 p-6 backdrop-blur sm:p-8"
          >
            <p className="text-2xs font-semibold tracking-[0.2em] text-muted uppercase">
              Ficha rápida
            </p>
            <dl className="mt-6 divide-y divide-line/70">
              {quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-[5.5rem_1fr] gap-4 py-3.5 first:pt-0 last:pb-0"
                >
                  <dt className="text-2xs font-semibold tracking-[0.12em] text-muted uppercase">
                    {fact.label}
                  </dt>
                  <dd className="flex items-start gap-2 text-sm leading-snug text-ink-soft">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-moss" />
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Cómo funciona */}
      <section
        id="como-funciona"
        className="scroll-mt-32 border-y border-line/70 bg-cream/30"
      >
        <div className="mx-auto w-full max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <TextReveal>
            <div className="max-w-2xl">
              <p className="text-2xs font-semibold tracking-[0.22em] text-moss uppercase">
                Cómo funciona
              </p>
              <h2 className="mt-3 font-display text-3xl font-normal tracking-[-0.02em] text-ink sm:text-4xl">
                De la idea al{" "}
                <span className="font-semibold text-moss italic">video pitch</span>.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-muted">
                Un recorrido simple para que tu equipo se concentre en lo importante: diseñar una
                solución útil y sustentable.
              </p>
            </div>
          </TextReveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {rallySteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.06} className="h-full">
                <article className="group h-full rounded-[1.5rem] border border-line/70 bg-white/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-moss/30 hover:bg-white hover:shadow-soft">
                  <div className="flex items-center justify-between">
                    <span className="grid size-10 place-items-center rounded-xl bg-sage text-forest transition-colors duration-300 group-hover:bg-forest group-hover:text-lime">
                      <RallyIcon name={step.icon} className="size-5" />
                    </span>
                    <span className="font-display text-sm text-moss/60 italic">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl leading-snug font-normal text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.7] text-muted">
                    {step.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Fechas */}
      <section
        id="fechas"
        className="mx-auto w-full max-w-7xl scroll-mt-32 px-5 py-20 lg:px-8 lg:py-24"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <TextReveal>
              <p className="text-2xs font-semibold tracking-[0.22em] text-moss uppercase">
                Fechas clave
              </p>
            </TextReveal>
            <TextReveal delay={0.05}>
              <h2 className="mt-3 max-w-xl font-display text-3xl font-normal tracking-[-0.02em] text-ink sm:text-4xl">
                Cuatro hitos, una{" "}
                <span className="font-semibold text-moss italic">idea en movimiento</span>.
              </h2>
            </TextReveal>
          </div>
          <Reveal y={12} blur={false}>
            <p className="max-w-xs text-sm leading-[1.7] text-muted sm:text-right">
              El proceso completo ocurre entre agosto y octubre de 2027, en diálogo con la VII
              Conferencia Internacional América Sustentable.
            </p>
          </Reveal>
        </div>

        <div className="mt-12">
          <RallyTimeline />
        </div>
      </section>

      {/* Bases */}
      <section id="bases" className="scroll-mt-32 border-y border-line/70 bg-cream/30">
        <div className="mx-auto w-full max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-16">
            <div>
              <TextReveal>
                <p className="text-2xs font-semibold tracking-[0.22em] text-moss uppercase">
                  Bases 2027
                </p>
              </TextReveal>
              <TextReveal delay={0.05}>
                <h2 className="mt-3 font-display text-3xl font-normal tracking-[-0.02em] text-ink sm:text-4xl">
                  Todo lo que necesitas{" "}
                  <span className="font-semibold text-moss italic">saber</span>.
                </h2>
              </TextReveal>
              <TextReveal delay={0.1}>
                <p className="mt-4 max-w-md text-[15px] leading-[1.7] text-muted">
                  Las bases del Rally Sustentable 2027 adaptan el espíritu colaborativo del Rally
                  Latinoamericano de Innovación a nuestra red académica y a los desafíos
                  ambientales y sociales de la región.
                </p>
              </TextReveal>
              <TextReveal delay={0.15}>
                <Link
                  href="/conferencia/registro-equipos"
                  className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-moss"
                >
                  Registrar mi equipo
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </TextReveal>
            </div>

            <Reveal y={18} blur={false}>
              <RallyAccordion
                items={rallyBases}
                idPrefix="rally-bases"
                defaultOpenId="participantes"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Evaluación */}
      <section
        id="evaluacion"
        className="mx-auto w-full max-w-7xl scroll-mt-32 px-5 py-20 lg:px-8 lg:py-24"
      >
        <TextReveal>
          <div className="max-w-2xl">
            <p className="text-2xs font-semibold tracking-[0.22em] text-moss uppercase">
              Evaluación
            </p>
            <h2 className="mt-3 font-display text-3xl font-normal tracking-[-0.02em] text-ink sm:text-4xl">
              Cinco criterios para{" "}
              <span className="font-semibold text-moss italic">buenas propuestas</span>.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-muted">
              Un jurado interdisciplinario revisará cada video pitch y valorará el potencial real
              de la solución para generar un cambio positivo.
            </p>
          </div>
        </TextReveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rallyCriteria.map((criterion, index) => (
            <Reveal
              key={criterion.n}
              delay={(index % 3) * 0.06}
              className="h-full"
            >
              <RallySpotlightCard>
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-10 place-items-center rounded-xl bg-sage text-forest">
                    <RallyIcon name={criterion.icon} className="size-5" />
                  </span>
                  <span className="font-display text-sm text-moss/60 italic">
                    {criterion.n}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl leading-snug font-normal text-ink">
                  {criterion.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.7] text-muted">
                  {criterion.description}
                </p>
              </RallySpotlightCard>
            </Reveal>
          ))}

          <Reveal delay={0.12} className="h-full">
            <div className="grain relative flex h-full flex-col justify-between overflow-hidden rounded-[1.5rem] bg-forest p-6 text-paper">
              <div
                aria-hidden="true"
                className="absolute -top-12 -right-12 size-40 rounded-full border border-paper/10"
              />
              <div>
                <span className="grid size-10 place-items-center rounded-xl bg-paper/10 text-lime">
                  <Users className="size-5" />
                </span>
                <p className="mt-5 text-2xs font-semibold tracking-[0.2em] text-lime uppercase">
                  Jurado
                </p>
                <h3 className="mt-2 font-display text-xl leading-snug font-normal">
                  Mirada interdisciplinaria
                </h3>
                <p className="mt-2 text-sm leading-[1.7] text-paper/65">
                  Especialistas de las universidades organizadoras y del ecosistema de innovación
                  evaluarán las propuestas de forma integrada.
                </p>
              </div>
              <p className="mt-6 text-xs font-medium text-paper/55">
                Resultados: 21 de octubre de 2027
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-32 border-y border-line/70 bg-cream/30">
        <div className="mx-auto w-full max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-16">
            <div>
              <TextReveal>
                <p className="text-2xs font-semibold tracking-[0.22em] text-moss uppercase">
                  Preguntas frecuentes
                </p>
              </TextReveal>
              <TextReveal delay={0.05}>
                <h2 className="mt-3 font-display text-3xl font-normal tracking-[-0.02em] text-ink sm:text-4xl">
                  Antes de{" "}
                  <span className="font-semibold text-moss italic">sumarte</span>.
                </h2>
              </TextReveal>
              <TextReveal delay={0.1}>
                <p className="mt-4 max-w-md text-[15px] leading-[1.7] text-muted">
                  ¿Tienes otra duda sobre el Rally? Escríbenos a{" "}
                  <a
                    href="mailto:contacto@americasustentable.cl"
                    className="font-semibold text-forest underline decoration-line underline-offset-4 hover:text-moss"
                  >
                    contacto@americasustentable.cl
                  </a>
                  .
                </p>
              </TextReveal>
            </div>

            <Reveal y={18} blur={false}>
              <RallyAccordion
                items={rallyFaqs}
                idPrefix="rally-faq"
                defaultOpenId="faq-disciplina"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto w-full max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <Reveal
          y={20}
          blur={false}
          className="grain relative overflow-hidden rounded-[2rem] bg-forest p-8 text-paper sm:rounded-[2.5rem] sm:p-12 lg:p-16"
        >
          <div
            aria-hidden="true"
            className="float-slow absolute -top-24 -right-24 size-72 rounded-full border border-paper/10"
          />
          <div
            aria-hidden="true"
            className="absolute -right-10 -bottom-32 size-96 rounded-full border border-paper/10"
          />
          <div
            aria-hidden="true"
            className="absolute -top-28 -right-8 size-56 rounded-full bg-lime/10 blur-3xl"
          />

          <div className="relative max-w-2xl">
            <p className="text-2xs font-semibold tracking-[0.22em] text-lime uppercase">
              Convocatoria abierta
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.08] font-normal tracking-[-0.02em] sm:text-4xl lg:text-5xl">
              Tu idea puede ser el próximo{" "}
              <span className="font-semibold text-lime italic">punto de partida</span>.
            </h2>
            <p className="mt-5 text-sm leading-[1.75] text-paper/70 sm:text-base">
              Forma tu equipo y presenta tu propuesta al Rally Sustentable 2027. El registro
              cierra el 30 de septiembre.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/conferencia/registro-equipos"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-lime px-6 py-3.5 text-sm font-semibold text-forest-deep transition-all duration-300 hover:-translate-y-0.5 hover:bg-lime-deep"
              >
                Registrar mi equipo
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/conferencia"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-paper/20 bg-paper/5 px-6 py-3.5 text-sm font-semibold text-paper transition-all duration-300 hover:-translate-y-0.5 hover:bg-paper/10"
              >
                Volver a la conferencia
              </Link>
            </div>
            <p className="mt-6 text-xs text-paper/50">
              ¿Dudas? Escríbenos a contacto@americasustentable.cl
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
