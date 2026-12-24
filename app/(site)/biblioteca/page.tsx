import type { Metadata } from "next";
import { FileText, Quote } from "lucide-react";
import { Reveal, TextReveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Biblioteca de papers",
  description:
    "Artículos de CULCYT Vol. 23, Núm. 1 (2026): edición especial sobre transición hacia una economía circular y sustentabilidad.",
};

const papers = [
  {
    id: "7190",
    title: "Identificación paramétrica para un amortiguador regenerativo electromecánico",
    authors: "Josmar Emmanuel Martínez Pérez, Miguel Alberto Domínguez Gurría, José Gabriel Mendoza Larios, Eduardo Barredo Hernández",
    year: "2026",
    line: "Ingeniería y energía",
    journal: "CULCYT · Vol. 23, Núm. 1 (2026)",
    pages: "5-17",
    abstract: "Este estudio presenta identificadores paramétricos basados en un enfoque algebraico para una suspensión pasiva con amortiguador regenerativo electromecánico.",
    keywords: ["amortiguador regenerativo", "identificación algebraica", "suspensión automotriz regenerativa", "parámetros físicos"],
    url: "https://doi.org/10.20983/culcyt.2026.1.2.1",
    pdf: "https://erevistas.uacj.mx/ojs/index.php/culcyt/article/download/7190/8946",
  },
  {
    id: "7434",
    title: "Optimización de la calidad y productividad en la manufactura de pastas mediante DMAIC y herramientas Lean-Six Sigma",
    authors: "Gissel Guadalupe Morales Medina, Erick Uriel Morales Cruz, Jair Jared Pérez Ambrosio",
    year: "2026",
    line: "Manufactura y calidad",
    journal: "CULCYT · Vol. 23, Núm. 1 (2026)",
    pages: "18-29",
    abstract: "La presente investigación mejora la calidad y productividad del proceso de elaboración de pastas en Tizayuca, Hidalgo, México, mediante Six Sigma DMAIC.",
    keywords: ["Six Sigma", "DMAIC", "mejora de procesos", "industria alimentaria", "control de calidad"],
    url: "https://doi.org/10.20983/culcyt.2026.1.2.2",
    pdf: "https://erevistas.uacj.mx/ojs/index.php/culcyt/article/download/7434/9083",
  },
  {
    id: "7185",
    title: "Modelo para la creación de una spin-off en Ciudad Juárez: consideraciones y prácticas",
    authors: "Tomás Francisco Limones Meraz, Roberto Romero López, Mario Macario Ruiz Grijalva",
    year: "2026",
    line: "Economía circular",
    journal: "CULCYT · Vol. 23, Núm. 1 (2026)",
    pages: "E2-E20",
    abstract: "El objetivo es plantear una metodología para crear una spin-off a partir de los trabajos de investigación e innovación de las instituciones de Ciudad Juárez, Chihuahua, México.",
    keywords: ["spin-off", "proyectos", "innovación", "investigación", "tecnológicos"],
    url: "https://doi.org/10.20983/culcyt.2026.1.2e.1",
    pdf: "https://erevistas.uacj.mx/ojs/index.php/culcyt/article/download/7185/9086",
  },
  {
    id: "7193",
    title: "Control ecoeficiente para equipos de prueba eléctrica en la industria electrónica",
    authors: "Geu M. Puentes-Conde, Ernesto Sifuentes de la Hoya, Javier Molina Salazar, Francisco Javier Enríquez-Aguilera, Guadalupe Navarro Enriquez",
    year: "2026",
    line: "Economía circular",
    journal: "CULCYT · Vol. 23, Núm. 1 (2026)",
    pages: "E21-E30",
    abstract: "Este artículo presenta un sistema de control ecoeficiente para equipos de prueba eléctrica en la manufactura de alarmas de humo, CO y gases explosivos.",
    keywords: ["control ecoeficiente", "sustentabilidad energética", "equipos de prueba eléctrica", "optimización energética", "reducción de emisiones"],
    url: "https://doi.org/10.20983/culcyt.2026.1.2e.2",
    pdf: "https://erevistas.uacj.mx/ojs/index.php/culcyt/article/download/7193/9087",
  },
  {
    id: "7207",
    title: "Sustentabilidad y seguridad en el transporte de mercancías en Ciudad Juárez: un análisis multicriterio con el método TOPSIS",
    authors: "Johana Medina Zárate, Iván Juan Carlos Pérez Olguín, Georgina Elizabeth Riosvelasco Monroy, Consuelo Catalina Fernández Gaxiola",
    year: "2026",
    line: "Logística sustentable",
    journal: "CULCYT · Vol. 23, Núm. 1 (2026)",
    pages: "E31-E39",
    abstract: "La investigación evalúa ocho alternativas de transporte de mercancías en Ciudad Juárez, Chihuahua, México, con criterios de tiempo, distancia, seguridad y emisiones de CO₂.",
    keywords: ["sustentabilidad", "seguridad", "toma de decisiones multicriterio", "TOPSIS", "transporte"],
    url: "https://doi.org/10.20983/culcyt.2026.1.2e.3",
    pdf: "https://erevistas.uacj.mx/ojs/index.php/culcyt/article/download/7207/9117",
  },
  {
    id: "7194",
    title: "Diseño sostenible de perfiles de elevador: mejorando la eficiencia aerodinámica en aeronaves experimentales",
    authors: "Jeannette Abril Nevárez Sánchez, Arturo Paz Pérez",
    year: "2026",
    line: "Ingeniería y energía",
    journal: "CULCYT · Vol. 23, Núm. 1 (2026)",
    pages: "E40-E57",
    abstract: "El trabajo aborda el diseño sostenible de perfiles de elevador para mejorar la eficiencia aerodinámica y reducir el consumo de combustible en aeronaves experimentales.",
    keywords: ["Dinámica de Fluidos Computacionales", "combustible", "elevador", "eficiencia aerodinámica", "perfil aerodinámico"],
    url: "https://doi.org/10.20983/culcyt.2026.1.2e.4",
    pdf: "https://erevistas.uacj.mx/ojs/index.php/culcyt/article/download/7194/9122",
  },
  {
    id: "7203",
    title: "Red neuronal para la detección inteligente de residuos orgánicos: hacia una solución ambiental sostenible",
    authors: "Guadalupe Navarro Enríquez, Trinidad Reyes Portillo, Dionisio Navarrete Baloes, Irving Bruno López Santos, Quetzal Elohim Bastarrachea Almodóvar, Geu M. Puentes-Conde",
    year: "2026",
    line: "Economía circular",
    journal: "CULCYT · Vol. 23, Núm. 1 (2026)",
    pages: "E58-E65",
    abstract: "El crecimiento poblacional plantea el desafío de equilibrar el desarrollo económico con la sostenibilidad ambiental, por lo que se evaluó una red neuronal para clasificar residuos orgánicos.",
    keywords: ["residuos orgánicos", "redes neuronales convolucionales", "visión artificial", "clasificación de residuos", "YOLOv5x"],
    url: "https://doi.org/10.20983/culcyt.2026.1.2e.5",
    pdf: "https://erevistas.uacj.mx/ojs/index.php/culcyt/article/download/7203/9123",
  },
  {
    id: "7205",
    title: "Solar Panel Stand Alone Microgrid Allocation System",
    authors: "José Trinidad Reyes Portillo, Guadalupe Navarro Enríquez, Adrián Francisco Loera Castro",
    year: "2026",
    line: "Ingeniería y energía",
    journal: "CULCYT · Vol. 23, Núm. 1 (2026)",
    pages: "E66-E73",
    abstract: "Se desarrollaron dos métodos para seleccionar componentes eléctricos óptimos de n-proveedores en una microrred solar, equilibrando costos y eficiencia general del sistema.",
    keywords: ["optimización", "microrred", "paneles solares"],
    url: "https://doi.org/10.20983/culcyt.2026.1.2e.6",
    pdf: "https://erevistas.uacj.mx/ojs/index.php/culcyt/article/download/7205/9124",
  },
  {
    id: "7208",
    title: "Modelación de red hidráulica de alcantarillado sanitario. Caso de estudio en Mexicali, Baja California, México",
    authors: "Irma Lorena Villagrana García, Marco Antonio Montoya Alcaraz, Carlos Salazar-Briones, José Ruiz-Gibert",
    year: "2026",
    line: "Agua y saneamiento",
    journal: "CULCYT · Vol. 23, Núm. 1 (2026)",
    pages: "E74-E83",
    abstract: "El acceso a sistemas de alcantarillado adecuados es un desafío en ciudades de países en desarrollo, y la modelación hidráulica resulta clave para garantizar su eficiencia y sostenibilidad.",
    keywords: ["alcantarillado sanitario", "hidráulica", "modelación de redes", "infraestructura", "optimización"],
    url: "https://doi.org/10.20983/culcyt.2026.1.2e.7",
    pdf: "https://erevistas.uacj.mx/ojs/index.php/culcyt/article/download/7208/9125",
  },
  {
    id: "7209",
    title: "Selección de proveedores verdes en la cadena de suministro: aplicación del método MEREC en la industria maquiladora",
    authors: "Alejandra Holguín Avila, Luis Asunción Pérez Domínguez, Roberto Romero Lopez, David Luviano Cruz, Erwin Adán Martínez Gómez",
    year: "2026",
    line: "Economía circular",
    journal: "CULCYT · Vol. 23, Núm. 1 (2026)",
    pages: "E84-E92",
    abstract: "La selección de proveedores verdes es primordial para una gestión responsable de las cadenas de suministro y la competitividad empresarial sostenible.",
    keywords: ["proveedores verdes", "MCDM", "sostenibilidad empresarial", "cadena de suministro"],
    url: "https://doi.org/10.20983/culcyt.2026.1.2e.8",
    pdf: "https://erevistas.uacj.mx/ojs/index.php/culcyt/article/download/7209/9126",
  },
  {
    id: "7350",
    title: "Residuos voluminosos en Latinoamérica: caso de estudio para los colchones en desuso",
    authors: "Ana María Jiménez Leal, Rodrigo Barraza Alonso, Leonardo Rodríguez",
    year: "2026",
    line: "Economía circular",
    journal: "CULCYT · Vol. 23, Núm. 1 (2026)",
    pages: "E93-E100",
    abstract: "Este trabajo presenta un modelo de gestión para la recolección, reciclaje y valorización de colchones en desuso en nueve comunas de la Región Metropolitana, Chile.",
    keywords: ["sustentabilidad industrial", "residuos voluminosos", "valoración de residuos", "colchones en desuso", "economía circular"],
    url: "https://doi.org/10.20983/culcyt.2026.1.2e.9",
    pdf: "https://erevistas.uacj.mx/ojs/index.php/culcyt/article/download/7350/9128",
  },
  {
    id: "7222",
    title: "Función socioambiental de las empresas turísticas: enfoques locales para desafíos globales",
    authors: "María José Rueda, Salomé Raquel Vega, María Agustina Bres, Luz María Kasperski",
    year: "2026",
    line: "Turismo sostenible",
    journal: "CULCYT · Vol. 23, Núm. 1 (2026)",
    pages: "E101-E118",
    abstract: "El trabajo analiza cómo las empresas turísticas pueden minimizar sus impactos negativos mediante estrategias de desarrollo sostenible que beneficien ecosistemas y comunidades.",
    keywords: ["turismo sostenible", "responsabilidad socioambiental empresarial", "equidad intergeneracional"],
    url: "https://doi.org/10.20983/culcyt.2026.1.2e.10",
    pdf: "https://erevistas.uacj.mx/ojs/index.php/culcyt/article/download/7222/9131",
  },
  {
    id: "7210",
    title: "Factores críticos de desempeño y seguridad en SI mediante TOPSIS: determinantes para la sustentabilidad empresarial",
    authors: "Monserrat Reséndiz Leos, Patricia Parroquin-Amaya, Iván Juan Carlos Pérez-Olguín, Karla Miroslava Olmos-Sánchez",
    year: "2026",
    line: "Gestión y tecnología",
    journal: "CULCYT · Vol. 23, Núm. 1 (2026)",
    pages: "E119-E131",
    abstract: "Este estudio identifica y jerarquiza los factores críticos que inciden en el desempeño y seguridad de los Sistemas de Información para fortalecer la sustentabilidad empresarial.",
    keywords: ["IS Performance and Security", "TOPSIS", "PRISMA and Sustainability."],
    url: "https://doi.org/10.20983/culcyt.2026.1.2e.11",
    pdf: "https://erevistas.uacj.mx/ojs/index.php/culcyt/article/download/7210/9175",
  },
];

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
        </div>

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
                  <a href={paper.url} target="_blank" rel="noreferrer">
                    {paper.title}
                  </a>
                </h3>
                <p className="mt-2 text-xs text-muted">{paper.authors}</p>

                {paper.abstract && (
                  <p className="mt-4 text-sm leading-[1.7] text-ink-soft">{paper.abstract}</p>
                )}

                {paper.keywords.length > 0 && (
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
                )}

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-line/70 pt-4">
                  <span className="inline-flex items-center gap-2 text-2xs text-muted">
                    <FileText className="size-3.5 shrink-0 text-moss/70" />
                    {paper.journal} · {paper.pages}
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
