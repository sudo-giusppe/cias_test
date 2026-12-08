import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  Check,
  Clock,
  GraduationCap,
  Sparkles,
  Users,
} from "lucide-react";
import { CoursesExplorer } from "@/components/courses-explorer";
import { learningPaths } from "@/lib/courses";

export const metadata: Metadata = {
  title: "Cursos de capacitación",
  description:
    "Cursos de capacitación en Ley REP, análisis de ciclo de vida con openLCA, economía circular, riesgos, gestión humanitaria y compliance ambiental.",
};

const stats = [
  { value: "9", label: "programas activos" },
  { value: "1.200", label: "profesionales formados" },
  { value: "92%", label: "satisfacción" },
  { value: "100%", label: "certificación digital" },
];

const faqs = [
  {
    q: "¿Los cursos entregan certificado?",
    a: "Sí. Al completar el 75% de las sesiones y la evaluación final recibes un certificado digital verificable, con horas y contenidos.",
  },
  {
    q: "¿Puedo pagar desde cualquier país?",
    a: "Sí. La inscripción se procesa en USD y acepta tarjetas internacionales. Para instituciones emitimos factura y cotización.",
  },
  {
    q: "¿Las clases quedan grabadas?",
    a: "En los cursos online en vivo las sesiones se graban y quedan disponibles por 60 días. Los cursos autogestionados tienen acceso por 6 meses.",
  },
];

export default function CursosPage() {
  return (
    <>
      {/* Hero */}
      <section className="grain relative overflow-hidden border-b border-line bg-cream/50">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pt-10 pb-16 lg:px-8 lg:pt-14 lg:pb-20">
          <nav aria-label="Migas de pan" className="flex items-center gap-2 text-xs text-muted">
            <Link href="/" className="hover:text-ink">Inicio</Link>
            <span className="text-line">/</span>
            <span className="text-ink-soft">Cursos</span>
          </nav>

          <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5 text-[0.62rem] font-semibold tracking-[0.18em] text-moss uppercase">
                <GraduationCap className="size-3.5" />
                Formación continua 2026
              </div>

              <h1 className="mt-6 max-w-2xl font-display text-[2.8rem] leading-[0.98] font-medium tracking-tight text-ink sm:text-6xl lg:text-[4rem]">
                Capacitación que se aplica{" "}
                <span className="italic text-moss">el lunes</span>.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft">
                Programas técnicos y breves para equipos de sostenibilidad, operaciones,
                cumplimiento y territorio. Casos reales, herramientas abiertas y relatores que
                trabajan en terreno.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="#catalogo"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-moss"
                >
                  Ver catálogo completo <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="#empresas"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-paper"
                >
                  <Building2 className="size-4" /> Programas para equipos
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="grain relative overflow-hidden rounded-[1.5rem] bg-forest p-7 text-paper shadow-[0_30px_60px_-35px_rgba(8,42,32,0.55)] sm:p-8">
                <div className="absolute -top-12 -right-8 size-40 rounded-full border border-paper/10" aria-hidden="true" />
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-lime/15 px-2.5 py-1 text-[0.58rem] font-semibold tracking-[0.14em] text-lime uppercase">
                    <Sparkles className="size-3" /> Ruta destacada
                  </span>
                  <span className="font-display text-sm italic text-paper/40">01</span>
                </div>

                <h2 className="mt-5 font-display text-3xl font-medium tracking-tight">
                  Especialización REP
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-paper/60">
                  Tres cursos, una ruta. Del marco legal a la operación y el compliance.
                </p>

                <ul className="mt-6 space-y-3 border-t border-paper/10 pt-5">
                  {[
                    "Ley REP en la práctica",
                    "Economía circular para envases",
                    "Compliance ambiental y auditoría",
                  ].map((item, index) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-paper/85">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full border border-paper/15 text-[0.6rem] text-lime">
                        {index + 1}
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-end justify-between border-t border-paper/10 pt-5">
                  <div>
                    <p className="text-[0.58rem] tracking-wide text-paper/40 uppercase">Ruta completa</p>
                    <p className="mt-1 font-display text-2xl font-medium">
                      USD 690{" "}
                      <span className="text-sm font-normal text-paper/40 line-through">760</span>
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-4 py-2 text-xs font-semibold text-forest-deep">
                    26 horas <ArrowUpRight className="size-3.5" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative border-t border-line bg-paper/60">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-2 divide-x divide-line px-5 lg:grid-cols-4 lg:px-8">
            {stats.map((stat) => (
              <div key={stat.label} className="px-4 py-6 first:pl-0 sm:px-8">
                <p className="font-display text-2xl font-medium text-ink sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-[0.65rem] text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Catálogo */}
      <section id="catalogo" className="mx-auto w-full max-w-7xl scroll-mt-32 px-5 py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-[0.65rem] font-semibold tracking-[0.22em] text-moss uppercase">
              Catálogo 2026
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              Elige por competencia, no por catálogo.
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-muted">
            Todos los cursos incluyen material descargable, ejercicios aplicados y certificado
            digital.
          </p>
        </div>

        <div className="mt-10">
          <CoursesExplorer />
        </div>
      </section>

      {/* Rutas */}
      <section className="border-y border-line bg-cream/40">
        <div className="mx-auto w-full max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-[0.65rem] font-semibold tracking-[0.22em] text-moss uppercase">
              Itinerarios
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              Rutas de especialización
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Combina cursos con un descuento de ruta y avanza hacia un perfil técnico verificable.
            </p>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {learningPaths.map((path, index) => (
              <article
                key={path.title}
                className="flex flex-col rounded-2xl border border-line bg-paper p-6 transition-shadow hover:shadow-[0_24px_50px_-34px_rgba(19,37,31,0.4)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[0.58rem] font-semibold tracking-[0.16em] text-moss uppercase">
                    {path.tag}
                  </span>
                  <span className="font-display text-sm italic text-muted/50">0{index + 1}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-medium text-ink">{path.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">{path.description}</p>

                <ul className="mt-5 space-y-2">
                  {path.courses.map((course) => (
                    <li key={course} className="flex items-start gap-2 text-xs text-ink-soft">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-moss" />
                      {course}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center gap-4 border-t border-line pt-4 text-[0.65rem] text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="size-3.5" /> {path.hours} h
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="size-3.5" /> {path.courses.length} cursos
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Award className="size-3.5" /> {path.level}
                  </span>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <p className="font-display text-xl font-medium text-ink">USD {path.price}</p>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-full bg-forest px-4 py-2 text-xs font-semibold text-paper hover:bg-moss"
                  >
                    Inscribirme <ArrowUpRight className="size-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Empresas */}
      <section id="empresas" className="mx-auto w-full max-w-7xl scroll-mt-32 px-5 py-20 lg:px-8 lg:py-24">
        <div className="grid overflow-hidden rounded-[2rem] border border-line bg-paper lg:grid-cols-[1.15fr_0.85fr]">
          <div className="p-8 sm:p-12">
            <p className="text-[0.65rem] font-semibold tracking-[0.22em] text-clay uppercase">
              Formación in-company
            </p>
            <h2 className="mt-3 max-w-lg font-display text-3xl leading-tight font-medium tracking-tight text-ink sm:text-4xl">
              Un programa diseñado para el problema real de tu equipo.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-soft">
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
                <div key={item} className="flex items-start gap-2.5 text-xs text-ink-soft">
                  <Check className="mt-0.5 size-4 shrink-0 text-moss" />
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="mailto:con.asustentable@uacj.mx?subject=Programa%20in-company"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-paper hover:bg-moss"
              >
                Solicitar propuesta <ArrowUpRight className="size-4" />
              </a>
              <Link
                href="/gestion"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink hover:bg-cream"
              >
                Ver plataforma de gestión
              </Link>
            </div>
          </div>

          <div className="relative flex flex-col justify-between gap-8 bg-sage/70 p-8 sm:p-10">
            <div>
              <span className="grid size-12 place-items-center rounded-2xl bg-forest text-lime">
                <Users className="size-5" />
              </span>
              <p className="mt-6 font-display text-5xl leading-none font-medium text-forest-deep">92%</p>
              <p className="mt-2 max-w-[15rem] text-xs leading-relaxed text-forest/70">
                de los equipos reporta aplicar al menos una herramienta del curso en su primer mes.
              </p>
            </div>
            <div className="space-y-3">
              {["Municipalidades", "SIG y productores REP", "Consultoras ambientales"].map((sector) => (
                <div key={sector} className="flex items-center justify-between border-t border-forest/10 pt-3 text-xs text-forest-deep">
                  {sector}
                  <ArrowUpRight className="size-3.5 text-forest/40" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ + CTA */}
      <section className="border-t border-line bg-cream/40">
        <div className="mx-auto grid w-full max-w-7xl gap-14 px-5 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-24">
          <div>
            <p className="text-[0.65rem] font-semibold tracking-[0.22em] text-moss uppercase">
              Preguntas frecuentes
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink">
              Sobre los cursos
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              ¿Necesitas algo específico? Escríbenos y te orientamos según tu rol y experiencia.
            </p>
            <a
              href="mailto:con.asustentable@uacj.mx"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-moss"
            >
              Hablar con el equipo <ArrowUpRight className="size-4" />
            </a>
          </div>

          <div className="divide-y divide-line border-y border-line">
            {faqs.map((faq) => (
              <details key={faq.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-ink">
                  {faq.q}
                  <span className="grid size-6 shrink-0 place-items-center rounded-full border border-line text-muted transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-xl text-xs leading-relaxed text-muted">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
