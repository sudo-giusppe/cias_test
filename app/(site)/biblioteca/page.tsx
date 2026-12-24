import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Download,
  FileText,
  Quote,
  Sparkles,
} from "lucide-react";
import { Reveal, TextReveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Biblioteca de papers",
  description:
    "Publicaciones científicas de la red América Sustentable: economía circular, cambio climático, gestión de residuos y sostenibilidad regional.",
};

const papers = [
  {
    id: "simbiosis-industrial-cadenas-valor",
    title: "Economía circular y simbiosis industrial en cadenas de valor latinoamericanas",
    authors: "R. Pizarro, M. Andrade, C. Fuentes",
    year: "2026",
    line: "Economía circular",
    journal: "Edición especial CIAS 2026 · Scopus / SciELO",
    abstract:
      "El estudio analiza ocho casos de simbiosis industrial en Chile y México y propone un marco de indicadores circulares ajustado a los recursos y capacidades de empresas medianas de la región.",
    keywords: ["Simbiosis industrial", "Ecodiseño", "Chile", "México"],
  },
  {
    id: "huella-carbono-alcance-tres-pymes",
    title: "Huella de carbono organizacional: alcance 3 en pymes exportadoras",
    authors: "D. Montoya, L. Herrera, J. Salas",
    year: "2026",
    line: "Cambio climático",
    journal: "Edición especial CIAS 2026 · Scopus / SciELO",
    abstract:
      "Se estima la huella de alcance 3 de doce pymes exportadoras mediante ISO 14064 y datos primarios de proveedores. Los resultados muestran que la logística y los insumos son las categorías prioritarias de mitigación.",
    keywords: ["Huella de carbono", "ISO 14064", "Alcance 3"],
  },
  {
    id: "ley-re-municipios-chile",
    title: "Implementación de la Ley REP en municipios de Chile: brechas y aprendizajes",
    authors: "V. Rojas, P. Muñoz, F. Contreras",
    year: "2025",
    line: "Gestión de residuos",
    journal: "Revista de Gestión Sustentable",
    abstract:
      "A partir de entrevistas a equipos municipales y gestores de SIG, el artículo identifica las brechas operativas y regulatorias que enfrentan los municipios durante los primeros años de implementación de la Ley 20.920.",
    keywords: ["Ley REP", "Municipalidades", "SIG"],
  },
  {
    id: "resiliencia-hidrica-ciudades-intermedias",
    title: "Gestión humanitaria y resiliencia hídrica en ciudades intermedias",
    authors: "S. Delgado, A. Jiménez, M. Lobos",
    year: "2025",
    line: "Gestión humanitaria",
    journal: "Revista de Estudios Ambientales Latinoamericanos",
    abstract:
      "El artículo vincula planes de continuidad operativa con escenarios de escasez hídrica en ciudades intermedias de México y Chile, y propone protocolos de respuesta conjunta entre gobierno local y comunidad.",
    keywords: ["Resiliencia", "Agua", "Continuidad operativa"],
  },
  {
    id: "valoricacion-residuos-organicos",
    title: "Valorización de residuos orgánicos y compostaje descentralizado",
    authors: "K. Sepúlveda, R. Lara, T. Morales",
    year: "2024",
    line: "Residuos",
    journal: "Edición especial CIAS 2024 · Scopus / SciELO",
    abstract:
      "Se evalúan alternativas de compostaje descentralizado para mercados y ferias municipales, comparando costos operativos, calidad del compost y reducción de emisiones respecto de la disposición final.",
    keywords: ["Compostaje", "Residuos orgánicos", "Emisiones"],
  },
  {
    id: "ecodiseno-envases-reciclabilidad",
    title: "Ecodiseño de envases y reciclabilidad efectiva",
    authors: "N. Cortés, I. Bravo",
    year: "2024",
    line: "Economía circular",
    journal: "Edición especial CIAS 2024 · Scopus / SciELO",
    abstract:
      "Mediante análisis de ciclo de vida y pruebas de laboratorio, se comparan envases convencionales y alternativas mono-material en términos de reciclabilidad, huella y costo total de ciclo de vida.",
    keywords: ["Ecodiseño", "Envases", "ACV"],
  },
  {
    id: "gobernanza-climatica-multinivel",
    title: "Gobernanza climática multinivel entre Chile y México",
    authors: "C. Vera, L. Domínguez, E. Galindo",
    year: "2024",
    line: "Política ambiental",
    journal: "Revista de Política y Sustentabilidad",
    abstract:
      "El artículo compara los arreglos institucionales para la acción climática en ambos países y argumenta que la coordinación entre niveles de gobierno es más determinante que la ambición formal de las metas.",
    keywords: ["Gobernanza", "Política climática", "Cooperación"],
  },
  {
    id: "acv-proceso-agroindustrial",
    title: "Evaluación de ciclo de vida en un proceso agroindustrial regional",
    authors: "G. Peñaloza, A. Traverso",
    year: "2024",
    line: "Análisis de ciclo de vida",
    journal: "Edición especial CIAS 2024 · Scopus / SciELO",
    abstract:
      "Se cuantifican los impactos ambientales de una cadena agroindustrial completa bajo abordaje cradle-to-gate. Las etapas agrícola y de refinación concentran las principales cargas ambientales del sistema.",
    keywords: ["ACV", "Agroindustria", "Impactos"],
  },
];

const lines = ["Todas", ...Array.from(new Set(papers.map((paper) => paper.line)))];

export default function BibliotecaPage() {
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
            <Link href="/" className="transition-colors hover:text-ink">
              Inicio
            </Link>
            <span className="text-line">/</span>
            <span className="text-ink-soft">Biblioteca</span>
          </nav>

          <div className="mt-10 grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
            <div>
              <TextReveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-line/80 bg-white/60 px-3.5 py-1.5 text-2xs font-semibold tracking-[0.18em] text-moss uppercase backdrop-blur">
                  <BookOpen className="size-3.5" />
                  Producción científica
                </div>
              </TextReveal>

              <TextReveal delay={0.06}>
                <h1 className="mt-6 max-w-2xl font-display text-[2.8rem] leading-[1.02] font-normal tracking-[-0.02em] text-ink sm:text-6xl lg:text-[4rem]">
                  Biblioteca de <span className="font-semibold text-moss italic">papers</span>
                </h1>
              </TextReveal>

              <TextReveal delay={0.12}>
                <p className="mt-7 max-w-xl text-[15px] leading-[1.75] text-ink-soft sm:text-base">
                  Investigaciones seleccionadas de la red CIAS. Trabajos sobre economía circular,
                  cambio climático, residuos y gestión humanitaria publicados en ediciones
                  especiales de revistas indexadas en Scopus y SciELO.
                </p>
              </TextReveal>
            </div>

            <Reveal delay={0.12} y={22} blur={false}>
              <div className="rounded-[1.75rem] border border-line/80 bg-white/70 p-6 shadow-soft backdrop-blur sm:p-7">
                <div className="flex items-center justify-between">
                  <p className="text-2xs font-semibold tracking-[0.2em] text-muted uppercase">
                    Archivo abierto
                  </p>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sage px-2.5 py-1 text-2xs font-semibold text-forest uppercase">
                    <Sparkles className="size-3" />
                    Indexado
                  </span>
                </div>
                <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5">
                  {[
                    { value: `${papers.length}`, label: "papers publicados" },
                    { value: "4", label: "líneas de investigación" },
                    { value: "2", label: "países sede" },
                    { value: "100%", label: "revisión por pares" },
                  ].map((item) => (
                    <div key={item.label}>
                      <dt className="font-display text-3xl leading-none font-normal text-ink">
                        {item.value}
                      </dt>
                      <dd className="mt-1.5 text-xs text-muted">{item.label}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 border-t border-line/70 pt-4">
                  <a
                    href="/conferencia#participacion"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-moss"
                  >
                    Enviar un trabajo a CIAS 2027 <ArrowRight className="size-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Papers */}
      <section className="mx-auto w-full max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <TextReveal>
            <p className="text-2xs font-semibold tracking-[0.22em] text-moss uppercase">
              Publicaciones
            </p>
            <h2 className="mt-3 font-display text-3xl font-normal tracking-[-0.02em] text-ink sm:text-4xl">
              Papers <span className="font-semibold text-moss italic">recientes</span>
            </h2>
          </TextReveal>
          <TextReveal delay={0.08}>
            <p className="max-w-sm text-sm leading-[1.7] text-muted">
              Explora por línea temática. Cada ficha incluye autores, edición y resumen.
            </p>
          </TextReveal>
        </div>

        <Reveal delay={0.06} y={14} blur={false}>
          <div className="mt-8 flex flex-wrap items-center gap-2">
            {lines.map((line) => (
              <span
                key={line}
                className="rounded-full border border-line/80 bg-white/60 px-3.5 py-1.5 text-xs font-medium text-ink-soft"
              >
                {line}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {papers.map((paper, index) => (
            <Reveal key={paper.id} delay={(index % 2) * 0.06} className="h-full">
              <article className="group flex h-full flex-col rounded-[1.5rem] border border-line/80 bg-white/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-line hover:bg-white hover:shadow-soft">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-cream px-2.5 py-1 text-2xs font-semibold tracking-wide text-moss uppercase">
                    {paper.line}
                  </span>
                  <span className="font-display text-sm text-muted/70 italic">{paper.year}</span>
                </div>

                <h3 className="mt-5 font-display text-[1.35rem] leading-snug font-normal text-ink transition-colors group-hover:text-moss">
                  {paper.title}
                </h3>
                <p className="mt-2 text-xs text-muted">{paper.authors}</p>

                <p className="mt-4 text-sm leading-[1.7] text-ink-soft">{paper.abstract}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {paper.keywords.map((keyword) => (
                    <span
                      key={keyword}
                      className="rounded-full border border-line/70 px-2 py-0.5 text-2xs text-muted"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-line/70 pt-4">
                  <span className="inline-flex items-center gap-2 text-2xs text-muted">
                    <FileText className="size-3.5 shrink-0 text-moss/70" />
                    {paper.journal}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-2xs font-semibold text-forest">
                    <Quote className="size-3" />
                    Resumen
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line/70 bg-cream/30">
        <div className="mx-auto w-full max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <Reveal y={20} blur={false}>
            <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-line/80 bg-gradient-to-br from-white/70 to-paper px-8 py-10 sm:flex-row sm:items-center sm:px-10">
              <div>
                <p className="text-2xs font-semibold tracking-[0.22em] text-clay uppercase">
                  Convocatoria abierta
                </p>
                <h2 className="mt-3 font-display text-2xl font-normal tracking-[-0.02em] text-ink sm:text-3xl">
                  Publica tu investigación en{" "}
                  <span className="font-semibold text-moss italic">CIAS 2027</span>
                </h2>
                <p className="mt-2 max-w-lg text-sm leading-[1.7] text-ink-soft">
                  Recepción de resúmenes hasta el 1 de septiembre de 2027. Los trabajos seleccionados
                  integran la edición especial indexada.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="https://econferencias.uacj.mx/ocs/index.php/ciamericasustentable/vicias2027"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-paper transition-all duration-300 hover:-translate-y-0.5 hover:bg-moss"
                >
                  <Download className="size-4" />
                  Enviar trabajo <ArrowUpRight className="size-4" />
                </a>
                <Link
                  href="/conferencia#fechas"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white/60 px-6 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
                >
                  Ver fechas clave
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
