import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileVideo, Lightbulb, Users } from "lucide-react";
import { Reveal, TextReveal } from "@/components/reveal";
import { HackathonRegistrationForm } from "@/components/hackathon-registration-form";

export const metadata: Metadata = {
  title: "Registro de equipos · Hackathon Sustentable 2027",
  description:
    "Registro de equipos estudiantiles para el Hackathon Sustentable 2027 de la Conferencia Internacional América Sustentable.",
};

const steps = [
  {
    icon: Users,
    title: "Forma tu equipo",
    desc: "Reúne estudiantes de distintas disciplinas con interés en sostenibilidad.",
  },
  {
    icon: Lightbulb,
    title: "Recibe el desafío",
    desc: "La organización enviará el reto y las condiciones de participación.",
  },
  {
    icon: FileVideo,
    title: "Entrega tu video",
    desc: "Graba la presentación de la propuesta y envíala según las bases.",
  },
];

export default function RegistroEquiposPage() {
  return (
    <>
      <section className="grain relative overflow-hidden border-b border-line/70 bg-cream/30">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-24 -left-20 size-[26rem] rounded-full bg-paper/80 blur-3xl" />
          <div className="absolute right-0 bottom-0 size-[22rem] rounded-full bg-sage/50 blur-3xl" />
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
            <span className="text-ink-soft">Registro de equipos</span>
          </nav>

          <div className="mt-10 max-w-2xl">
            <TextReveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-line/70 bg-white/60 px-3.5 py-1.5 text-2xs font-semibold tracking-[0.18em] text-moss uppercase backdrop-blur">
                <span className="size-1.5 rounded-full bg-lime-deep" />
                Hackathon Sustentable 2027
              </div>
            </TextReveal>

            <TextReveal delay={0.06}>
              <h1 className="mt-6 font-display text-[2.8rem] leading-[1.02] font-normal tracking-[-0.02em] text-ink sm:text-6xl">
                Registro de <span className="font-semibold text-moss italic">equipos</span>
              </h1>
            </TextReveal>

            <TextReveal delay={0.12}>
              <p className="mt-6 text-[15px] leading-[1.75] text-ink-soft sm:text-base">
                Completa los datos del equipo para participar en el Hackathon Sustentable 2027.
                El desafío y las indicaciones para la entrega del video se comunican al confirmar
                el registro.
              </p>
            </TextReveal>

            <TextReveal delay={0.16}>
              <Link
                href="/conferencia"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-moss"
              >
                <ArrowLeft className="size-4" /> Volver a la conferencia
              </Link>
            </TextReveal>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
          <Reveal y={18} blur={false}>
            <p className="text-2xs font-semibold tracking-[0.2em] text-moss uppercase">
              Cómo funciona
            </p>
            <ol className="mt-6 space-y-5 border-t border-line/70 pt-6">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-sage text-forest">
                    <step.icon className="size-4" />
                  </span>
                  <div>
                    <p className="text-2xs font-semibold tracking-[0.16em] text-muted uppercase">
                      0{index + 1}
                    </p>
                    <h2 className="mt-1 text-sm font-semibold text-ink">{step.title}</h2>
                    <p className="mt-1 text-sm leading-[1.7] text-muted">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.08} y={18} blur={false}>
            <HackathonRegistrationForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
