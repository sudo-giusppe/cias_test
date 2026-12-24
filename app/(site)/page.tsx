import Link from "next/link";
import Image from "next/image";
import { GlobeAmericas } from "@/components/globe-americas";
import { ThreeTslLogo } from "@/components/three-tsl-logo";
import { showDevelopmentSections } from "@/lib/features";
import { Reveal, TextReveal } from "@/components/reveal";
import { ArrowRight, Recycle } from "lucide-react";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="grain relative overflow-hidden bg-paper">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-32 -left-24 size-[30rem] rounded-full bg-cream/80 blur-3xl" />
          <div className="absolute top-1/3 -right-32 size-[26rem] rounded-full bg-sage/50 blur-3xl" />
          <div className="hero-grid absolute inset-0" />
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl gap-16 px-5 pt-16 pb-20 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:px-8 lg:pt-24 lg:pb-28">
          <div>
            <TextReveal>
              <h1 className="mt-7 max-w-2xl font-display text-[2.9rem] leading-[1.02] font-normal tracking-[-0.02em] text-ink sm:text-6xl lg:text-[4.4rem]">
                La sustentabilidad se{" "}
                <span className="font-semibold text-moss italic">investiga</span>, se enseña y se{" "}
                <span className="relative inline-block font-semibold text-forest italic">
                  gestiona
                  <svg
                    viewBox="0 0 220 12"
                    className="absolute -bottom-2 left-0 w-full text-lime-deep"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                  >
                    <path d="M2 9c55-5 120-6 216-3" stroke="currentColor" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                  </svg>
                </span>
                .
              </h1>
            </TextReveal>

            <TextReveal delay={0.12}>
              <p className="mt-8 max-w-xl text-[15px] leading-[1.75] tracking-[-0.01em] text-ink-soft sm:text-base">
                Una red latinoamericana que conecta investigación aplicada, formación y herramientas
                de gestión para responder a los desafíos ambientales y sociales de la región.
              </p>
            </TextReveal>

            <TextReveal delay={0.18}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/conferencia"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-paper shadow-[0_18px_40px_-24px_rgba(20,53,30,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-moss"
                >
                  Explorar la conferencia
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                {showDevelopmentSections && (
                  <Link
                    href="/gestion"
                    className="group inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white/50 px-6 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/25 hover:bg-white"
                  >
                    <Recycle className="size-4" />
                    Probar la plataforma
                  </Link>
                )}
              </div>
            </TextReveal>

            <TextReveal delay={0.24}>
              <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line/70 pt-6">
                <span className="text-2xs font-semibold tracking-[0.16em] text-muted uppercase">
                  Organizan
                </span>
                <div className="flex flex-wrap items-center gap-6">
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
                      className="h-16 w-auto object-contain opacity-60 transition-opacity duration-300 hover:opacity-100"
                    />
                  ))}
                </div>
              </div>
            </TextReveal>
          </div>

          {/* TSL particle logo */}
          <ThreeTslLogo />
        </div>
      </section>

      {/* Regional map */}
      <section className="mx-auto w-full max-w-7xl px-5 pb-8 lg:px-8 lg:pb-12">
        <Reveal y={22} blur={false} className="relative overflow-hidden rounded-[2rem] bg-forest-deep sm:rounded-[2.5rem]">
          <div className="relative px-5 py-10 sm:px-10 lg:py-14">
            <GlobeAmericas />
          </div>
        </Reveal>
      </section>

    </>
  );
}
