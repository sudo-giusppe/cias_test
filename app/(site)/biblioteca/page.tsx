import type { Metadata } from "next";
import { FileText, Quote } from "lucide-react";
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

    </>
  );
}
