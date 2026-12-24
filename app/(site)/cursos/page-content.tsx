import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  CalendarDays,
  Check,
  Clock,
  GraduationCap,
  Monitor,
  Sparkles,
  Users,
} from "lucide-react";
import { featuredCourse } from "@/lib/courses";
import { Reveal, TextReveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Cursos de capacitación",
  description:
    "Curso de capacitación aplicada en economía circular, cambio climático y gestión de residuos, con casos reales, herramientas abiertas y certificación digital.",
  robots: {
    index: false,
    follow: false,
  },
};

const stats = [
  { value: "1", label: "programa activo" },
  { value: "1.200", label: "profesionales formados" },
  { value: "92%", label: "satisfacción" },
  { value: "100%", label: "certificación digital" },
];

const modules = [
  {
    n: "01",
    title: "Economía circular aplicada",
    description:
      "Ecodiseño, reciclabilidad y modelos de valorización para cerrar el ciclo de los materiales.",
  },
  {
    n: "02",
    title: "Cambio climático y huella de carbono",
    description:
      "Alcances 1, 2 y 3, ISO 14064 y planes de mitigación con métricas verificables.",
  },
  {
    n: "03",
    title: "Gestión de residuos y Ley REP",
    description:
      "Obligaciones, metas, SIG y trazabilidad de productos prioritarios.",
  },
  {
    n: "04",
    title: "Implementación y reporte",
    description:
      "Indicadores, evidencia y comunicación de resultados para la toma de decisiones.",
  },
];

const faqs = [
  {
    q: "¿El curso entrega certificado?",
    a: "Sí. Al completar el 75% de las sesiones y la evaluación final recibes un certificado digital verificable, con horas y contenidos.",
  },
  {
    q: "¿Puedo pagar desde cualquier país?",
    a: "Sí. La inscripción se procesa en USD y acepta tarjetas internacionales. Para instituciones emitimos factura y cotización.",
  },
  {
    q: "¿Las clases quedan grabadas?",
    a: "Sí. Las sesiones se graban y quedan disponibles por 60 días, junto con el material descargable del programa.",
  },
];

export default function CursosContent() {
  const course = featuredCourse;

  return (
    <>
      {/* Hero */}
      <section className="grain relative overflow-hidden border-b border-line/70 bg-cream/40">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-24 right-1/4 size-[26rem] rounded-full bg-paper/80 blur-3xl" />
          <div className="absolute bottom-0 -left-24 size-[22rem] rounded-full bg-sage/60 blur-3xl" />
          <div className="hero-grid absolute inset-0" />
        </div>
        <div className="relative mx-auto w-full max-w-7xl px-5 pt-10 pb-16 lg:px-8 lg:pt-14 lg:pb-20">
          <nav aria-label="Migas de pan" className="flex items-center gap-2 text-xs text-muted">
            <Link href="/" className="transition-colors hover:text-ink">Inicio</Link>
            <span className="text-line">/</span>
            <span className="text-ink-soft">Cursos</span>
          </nav>

          <div className="mt-10 grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <div>
              <TextReveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-line/80 bg-white/60 px-3.5 py-1.5 text-2xs font-semibold tracking-[0.18em] text-moss uppercase backdrop-blur">
                  <GraduationCap className="size-3.5" />
                  Formación continua 2026
                </div>
              </TextReveal>

              <TextReveal delay={0.06}>
                <h1 className="mt-6 max-w-2xl font-display text-[2.8rem] leading-[1.02] font-normal tracking-[-0.02em] text-ink sm:text-6xl lg:text-[4rem]">
                  Capacitación aplicada en la{" "}
                  <span className="font-semibold text-moss italic">economía circular</span>, el cambio climático y
                  la gestión de residuos.
                </h1>
              </TextReveal>

              <TextReveal delay={0.12}>
                <p className="mt-7 max-w-xl text-[15px] leading-[1.75] text-ink-soft">
                  Un programa técnico y aplicado para equipos de sostenibilidad, operaciones y
                  cumplimiento. Casos reales, herramientas abiertas y relatores que trabajan en
                  terreno.
                </p>
              </TextReveal>

              <TextReveal delay={0.18}>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="#curso"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-paper shadow-[0_18px_40px_-24px_rgba(20,53,30,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-moss"
                  >
                    Conocer el curso <ArrowRight className="size-4" />
                  </Link>
                  <Link
                    href="#empresas"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white/50 px-6 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
                  >
                    <Building2 className="size-4" /> Programas para equipos
                  </Link>
                </div>
              </TextReveal>
            </div>

            <Reveal delay={0.12} y={22} blur={false}>
              <div className="relative overflow-hidden rounded-[1.75rem] border border-line/80 bg-white/70 p-7 shadow-soft backdrop-blur sm:p-8">
                <div className="absolute -top-16 -right-12 size-48 rounded-full bg-sage/70 blur-2xl" aria-hidden="true" />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-2.5 py-1 text-2xs font-semibold tracking-[0.14em] text-moss uppercase">
                      <Sparkles className="size-3" /> Curso 2026
                    </span>
                    <span className="font-display text-sm text-muted/60 italic">01</span>
                  </div>

                  <h2 className="mt-5 font-display text-3xl leading-[1.1] font-normal tracking-[-0.02em] text-ink">
                    {course.title}
                  </h2>
                  <p className="mt-3 text-sm leading-[1.7] text-ink-soft">
                    {course.summary}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-line/70 pt-5">
                    {[
                      "Economía circular y ecodiseño",
                      "Cambio climático y huella de carbono",
                      "Gestión de residuos y Ley REP",
                    ].map((item, index) => (
                      <li key={item} className="flex items-center gap-3 text-sm text-ink-soft">
                        <span className="grid size-6 shrink-0 place-items-center rounded-full border border-line bg-paper text-2xs font-semibold text-moss">
                          {index + 1}
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-end justify-between border-t border-line/70 pt-5">
                    <div>
                      <p className="text-2xs tracking-wide text-muted uppercase">Inversión</p>
                      <p className="mt-1 font-display text-3xl font-normal text-forest">
                        USD {course.price}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-4 py-2 text-xs font-semibold text-forest">
                      {course.hours} horas <ArrowUpRight className="size-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="relative border-t border-line/70 bg-paper/60">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-2 divide-x divide-line/70 px-5 lg:grid-cols-4 lg:px-8">
            {stats.map((stat) => (
              <div key={stat.label} className="px-4 py-6 first:pl-0 sm:px-8">
                <p className="font-display text-2xl font-normal text-ink sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-2xs text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curso */}
      <section id="curso" className="mx-auto w-full max-w-7xl scroll-mt-32 px-5 py-20 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <TextReveal>
            <p className="text-2xs font-semibold tracking-[0.22em] text-moss uppercase">
              Programa 2026
            </p>
          </TextReveal>
          <TextReveal delay={0.05}>
            <h2 className="mt-3 font-display text-3xl font-normal tracking-[-0.02em] text-ink sm:text-4xl">
              Un programa, <span className="font-semibold text-moss italic">tres frentes de acción</span>.
            </h2>
          </TextReveal>
          <TextReveal delay={0.1}>
            <p className="mt-4 text-[15px] leading-[1.7] text-muted">
              Recorre el ciclo completo: del diseño circular y la medición de emisiones a la gestión
              de residuos y el reporte de resultados.
            </p>
          </TextReveal>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {modules.map((module, index) => (
              <Reveal key={module.n} delay={index * 0.06} className="h-full">
                <article className="flex h-full flex-col rounded-[1.5rem] border border-line/80 bg-white/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-line hover:bg-white hover:shadow-soft">
                  <span className="font-display text-sm text-muted/60 italic">{module.n}</span>
                  <h3 className="mt-3 font-display text-xl leading-snug font-normal text-ink">
                    {module.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.7] text-muted">{module.description}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12} y={22} blur={false}>
            <aside className="flex h-full flex-col rounded-[1.75rem] bg-forest p-7 text-paper sm:p-8">
              <p className="text-2xs font-semibold tracking-[0.16em] text-lime uppercase">
                Detalles del curso
              </p>
              <h3 className="mt-3 font-display text-2xl leading-snug font-normal">
                {course.title}
              </h3>

              <ul className="mt-6 space-y-3 border-t border-paper/10 pt-5 text-sm text-paper/85">
                <li className="flex items-center gap-2.5">
                  <Clock className="size-4 text-lime" /> {course.hours} horas
                </li>
                <li className="flex items-center gap-2.5">
                  <Monitor className="size-4 text-lime" /> {course.modality}
                </li>
                <li className="flex items-center gap-2.5">
                  <CalendarDays className="size-4 text-lime" /> Inicio {course.start}
                </li>
                <li className="flex items-center gap-2.5">
                  <Award className="size-4 text-lime" /> Nivel {course.level}
                </li>
                <li className="flex items-center gap-2.5">
                  <Users className="size-4 text-lime" /> {course.seats} cupos
                </li>
              </ul>

              <div className="mt-6 border-t border-paper/10 pt-5">
                <p className="text-2xs tracking-wide text-paper/50 uppercase">Inversión</p>
                <p className="mt-1 font-display text-3xl font-normal">USD {course.price}</p>
              </div>

              <a
                href="mailto:contacto@americasustentable.cl?subject=Inscripci%C3%B3n%20curso%20econom%C3%ADa%20circular"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-lime px-5 py-3 text-sm font-semibold text-forest-deep transition-all duration-300 hover:-translate-y-0.5 hover:bg-paper"
              >
                Inscribirme <ArrowUpRight className="size-4" />
              </a>

              <p className="mt-4 flex items-start gap-2 text-2xs leading-relaxed text-paper/60">
                <Check className="mt-0.5 size-3.5 shrink-0 text-lime" />
                Incluye material descargable, ejercicios aplicados y certificado digital.
              </p>
            </aside>
          </Reveal>
        </div>
      </section>

      {/* Empresas */}
      <section id="empresas" className="mx-auto w-full max-w-7xl scroll-mt-32 px-5 py-20 lg:px-8 lg:py-24">
        <Reveal y={22} blur={false}>
          <div className="grid overflow-hidden rounded-[2rem] border border-line/80 bg-white/60 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="p-8 sm:p-12">
              <p className="text-2xs font-semibold tracking-[0.22em] text-clay uppercase">
                Formación in-company
              </p>
              <h2 className="mt-3 max-w-lg font-display text-3xl leading-[1.1] font-normal tracking-[-0.02em] text-ink sm:text-4xl">
                Un programa diseñado para el{" "}
                <span className="font-semibold text-moss italic">problema real</span> de tu equipo.
              </h2>
              <p className="mt-4 max-w-lg text-[15px] leading-[1.7] text-ink-soft">
                Adaptamos contenidos, casos y evaluación a tu industria, tus metas REP y tus
                herramientas internas. Modalidad presencial, online o híbrida.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  "Diagnóstico de brechas de competencia",
                  "Casos con datos de tu organización",
                  "Relatores técnicos y sectoriales",
                  "Reporte de aprendizaje por participante",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <Check className="mt-0.5 size-4 shrink-0 text-moss" />
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="mailto:contacto@americasustentable.cl?subject=Programa%20in-company"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-paper transition-all duration-300 hover:-translate-y-0.5 hover:bg-moss"
                >
                  Solicitar propuesta <ArrowUpRight className="size-4" />
                </a>
                <Link
                  href="/gestion"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white/60 px-6 py-3 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
                >
                  Ver plataforma de gestión
                </Link>
              </div>
            </div>

            <div className="relative flex flex-col justify-between gap-8 border-t border-line/70 bg-sage/50 p-8 sm:p-10 lg:border-t-0 lg:border-l">
              <div>
                <span className="grid size-12 place-items-center rounded-2xl bg-paper text-forest">
                  <Users className="size-5" />
                </span>
                <p className="mt-6 font-display text-5xl leading-none font-normal text-forest-deep">92%</p>
                <p className="mt-2 max-w-[15rem] text-sm leading-[1.7] text-forest/75">
                  de los equipos reporta aplicar al menos una herramienta del curso en su primer mes.
                </p>
              </div>
              <div className="space-y-3">
                {["Municipalidades", "SIG y productores REP", "Consultoras ambientales"].map((sector) => (
                  <div key={sector} className="flex items-center justify-between border-t border-forest/10 pt-3 text-sm text-forest-deep">
                    {sector}
                    <ArrowUpRight className="size-3.5 text-forest/40" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FAQ + CTA */}
      <section className="border-t border-line/70 bg-cream/30">
        <div className="mx-auto grid w-full max-w-7xl gap-14 px-5 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-24">
          <div>
            <TextReveal>
              <p className="text-2xs font-semibold tracking-[0.22em] text-moss uppercase">
                Preguntas frecuentes
              </p>
            </TextReveal>
            <TextReveal delay={0.05}>
              <h2 className="mt-3 font-display text-3xl font-normal tracking-[-0.02em] text-ink">
                Sobre el <span className="font-semibold text-moss italic">curso</span>
              </h2>
            </TextReveal>
            <TextReveal delay={0.1}>
              <p className="mt-4 max-w-sm text-[15px] leading-[1.7] text-muted">
                ¿Necesitas algo específico? Escríbenos y te orientamos según tu rol y experiencia.
              </p>
            </TextReveal>
            <TextReveal delay={0.15}>
              <a
                href="mailto:contacto@americasustentable.cl"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-moss"
              >
                Hablar con el equipo <ArrowUpRight className="size-4" />
              </a>
            </TextReveal>
          </div>

          <Reveal delay={0.1} y={18} blur={false}>
            <div className="divide-y divide-line/80 border-y border-line/80">
              {faqs.map((faq) => (
                <details key={faq.q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-ink">
                    {faq.q}
                    <span className="grid size-7 shrink-0 place-items-center rounded-full border border-line bg-white/60 text-muted transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-xl text-sm leading-[1.7] text-muted">{faq.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
