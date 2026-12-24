import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Reveal, TextReveal } from "@/components/reveal";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Download,
  FileText,
  Globe2,
  Mail,
  MapPin,
  PlayCircle,
  Users,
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
  { label: "Sedes", href: "#sedes" },
  { label: "Participación", href: "#participacion" },
  { label: "Programa", href: "#programa" },
  { label: "Comités", href: "#comites" },
];

const stats = [
  { value: "6", label: "ediciones realizadas" },
  { value: "27+", label: "universidades en red" },
  { value: "10.700", label: "personas vinculadas" },
  { value: "9", label: "líneas de investigación" },
];

const dates = [
  { date: "01 jun — 01 sep", year: "2027", label: "Envío de resúmenes", detail: "Plataforma OCS UACJ", state: "active" },
  { date: "15 sep", year: "2027", label: "Aceptación de resúmenes", detail: "Notificación por correo", state: "next" },
  { date: "30 sep", year: "2027", label: "Envío de artículo completo", detail: "Autores aceptados", state: "next" },
  { date: "01 oct", year: "2027", label: "Registro y pago", detail: "Ponentes y participantes", state: "next" },
  { date: "11 oct", year: "2027", label: "Publicación del programa", detail: "Sitio oficial", state: "next" },
  { date: "20—21 oct", year: "2027", label: "Conferencia", detail: "Chile y México, híbrida", state: "highlight" },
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

const venues = [
  {
    university: "UNAB",
    city: "Santiago, Chile",
    name: "Universidad Andrés Bello",
    role: "Sede anfitriona 2027",
  },
  {
    university: "UST",
    city: "Santiago, Chile",
    name: "Universidad Santo Tomás",
    role: "Comité permanente",
  },
  {
    university: "UACJ",
    city: "Ciudad Juárez, México",
    name: "Universidad Autónoma de Ciudad Juárez",
    role: "Plataforma OCS y secretaría",
  },
  {
    university: "UABC",
    city: "Baja California, México",
    name: "Universidad Autónoma de Baja California",
    role: "Comité permanente",
  },
];

const steps = [
  {
    n: "01",
    title: "Prepara tu resumen",
    desc: "Máximo 300 palabras. Incluye objetivo, metodología (si aplica), resultados o avances y conclusiones. Agrega de 3 a 5 palabras clave.",
  },
  {
    n: "02",
    title: "Postula en el OCS",
    desc: "Solo por la plataforma Open Conference System de la UACJ. No se aceptan propuestas por correo. Máximo dos ponencias por autor o grupo.",
  },
  {
    n: "03",
    title: "Recibe la aceptación",
    desc: "La notificación llega el 15 de septiembre. Si hay observaciones, tienes 15 días para ajustar o la participación se cancela.",
  },
  {
    n: "04",
    title: "Paga y participa",
    desc: "Registro por ECOPASS hasta el 1 de octubre. Envía el comprobante a contacto@americasustentable.cl. La conferencia es presencial en cada sede y se transmite online.",
  },
];

const rules = [
  "Postulación exclusiva mediante el OCS de la UACJ.",
  "Máximo dos propuestas por autor o grupo de autores.",
  "Propuestas incompletas o fuera de límite se rechazan automáticamente.",
  "Artículo completo: 30 de septiembre de 2027.",
  "Publicación de trabajos aceptados: 15 de septiembre de 2027.",
  "Pago de ponentes y participantes: hasta el 1 de octubre de 2027.",
];

const committee = [
  { name: "Dr. Leonardo Rodríguez Córdova", org: "UST, Chile" },
  { name: "Dr. Rodrigo Barraza Alonso", org: "UST, Chile" },
  { name: "Dra. Vianey Torres Arguelles", org: "UACJ, México" },
  { name: "Dra. Georgina Elizabeth Riosvelasco Monroy", org: "UACJ, México" },
  { name: "Dr. Vladimir Becerril Mendoza", org: "UABC, México" },
  { name: "Dr. Alex Bernardo Pimentel Mendoza", org: "UABC, México" },
];

const organizing = [
  { name: "Dra. Mariela Álvarez Argüelles", org: "UACJ, México" },
  { name: "Dra. Aimeé de los Ángeles Gutiérrez Vázquez", org: "UACJ, México" },
  { name: "M.T. Fernando Aragón Rogelio", org: "UACJ, México" },
  { name: "Dra. Yuridia Vega", org: "UABC, México" },
  { name: "Dr. Manuel Javier Rosel Solis", org: "UABC, México" },
];

const faqs = [
  {
    q: "¿Puedo participar de forma online?",
    a: "La conferencia se realiza de forma presencial en cada una de las universidades sede y se transmite en línea por el canal de YouTube @americasustentable. Las ponencias se presentan en las sedes.",
  },
  {
    q: "¿Dónde se publican los trabajos aceptados?",
    a: "Los trabajos seleccionados se publican en una edición especial de una revista indexada en Scopus y SciELO, en colaboración con la UACJ.",
  },
  {
    q: "¿Cuánto cuesta participar?",
    a: "La cuota es de USD 30 para estudiantes y USD 60 para profesores. El pago se realiza mediante la plataforma ECOPASS una vez aceptado el trabajo.",
  },
  {
    q: "¿Cuántas ponencias puedo presentar?",
    a: "Puedes registrar como máximo dos propuestas por autor o grupo de autores. Las propuestas que excedan el límite se rechazan automáticamente.",
  },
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

          <div className="mt-10 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <TextReveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-line/70 bg-white/60 px-3.5 py-1.5 text-2xs font-semibold tracking-[0.18em] text-moss uppercase backdrop-blur">
                  <span className="size-1.5 rounded-full bg-lime-deep" />
                  VII edición · 2027
                </div>
              </TextReveal>

              <TextReveal delay={0.06}>
                <h1 className="mt-6 font-display text-[2.8rem] leading-[1.02] font-normal tracking-[-0.02em] text-ink sm:text-6xl lg:text-[4.2rem]">
                  Conferencia Internacional{" "}
                  <span className="font-semibold text-moss italic">América Sustentable</span>
                </h1>
              </TextReveal>

              <TextReveal delay={0.12}>
                <p className="mt-7 max-w-xl text-[15px] leading-[1.75] text-ink-soft sm:text-base">
                  El encuentro académico y científico de referencia en sostenibilidad de la región.
                  Investigadores, académicos, profesionales y estudiantes de América Latina comparten
                  conocimiento, experiencias y propuestas para sociedades más resilientes.
                </p>
              </TextReveal>

              <TextReveal delay={0.16}>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-soft">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="size-4 text-moss" />
                  20 y 21 de octubre, 2027
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="size-4 text-moss" />
                  Chile y México · híbrida
                </span>
                  <span className="inline-flex items-center gap-2">
                    <Globe2 className="size-4 text-moss" />
                    Español
                  </span>
                </div>
              </TextReveal>

              <TextReveal delay={0.2}>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="https://econferencias.uacj.mx/ocs/index.php/ciamericasustentable/vicias2027"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-paper shadow-[0_18px_40px_-24px_rgba(20,53,30,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-moss"
                >
                  Registrar trabajo en OCS
                  <ArrowUpRight className="size-4" />
                </a>
                  <a
                    href="#programa"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white/50 px-6 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
                  >
                    <Download className="size-4" />
                    Descargar programa
                  </a>
                </div>
              </TextReveal>
            </div>

            <Reveal delay={0.12} y={22} blur={false} className="rounded-[1.75rem] border border-line/70 bg-white/70 p-6 shadow-soft backdrop-blur sm:p-7">
              <div className="flex items-center justify-between">
                <p className="text-2xs font-semibold tracking-[0.2em] text-muted uppercase">
                  Próximos hitos
                </p>
                <span className="rounded-full bg-sage px-2.5 py-1 text-2xs font-semibold text-forest uppercase">
                  Convocatoria abierta
                </span>
              </div>

              <dl className="mt-6 space-y-4">
                {dates.slice(0, 3).map((item, index) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-24 shrink-0 border-r border-line/70 pr-3">
                      <dt className="font-display text-lg leading-tight font-normal text-ink">
                        {item.date}
                      </dt>
                      <dd className="text-2xs tracking-wide text-muted">{item.year}</dd>
                    </div>
                    <div>
                      <p className={`text-sm font-semibold ${index === 0 ? "text-moss" : "text-ink"}`}>
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </dl>

              <div className="mt-6 border-t border-line/70 pt-4">
                <a href="#fechas" className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-moss">
                  Ver todas las fechas <ArrowRight className="size-3.5" />
                </a>
              </div>
            </Reveal>
          </div>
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
                Un encuentro que nació como red y hoy sostiene una{" "}
                <span className="font-semibold text-moss italic">comunidad científica</span>.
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
                { year: "2021", text: "Primera edición virtual. Networking y difusión focalizada." },
                { year: "2024", text: "Publicación de trabajos en revista indexada Scopus / SciELO." },
                { year: "2025", text: "Primer formato híbrido: UST Santiago y UACJ Ciudad Juárez." },
                { year: "2026", text: "VI edición con UNAB como sede anfitriona y cuatro universidades coorganizadoras." },
                { year: "2027", text: "VII edición: 20 y 21 de octubre, con sedes en Chile y México." },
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

      {/* Fechas */}
      <section id="fechas" className="scroll-mt-32 border-y border-line/70 bg-cream/30">
        <div className="mx-auto w-full max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <TextReveal>
              <p className="text-2xs font-semibold tracking-[0.22em] text-moss uppercase">
                Calendario
              </p>
              <h2 className="mt-3 font-display text-3xl font-normal tracking-[-0.02em] text-ink sm:text-4xl">
                Fechas clave <span className="font-semibold text-moss italic">2027</span>
              </h2>
            </TextReveal>
            <TextReveal delay={0.08}>
              <p className="max-w-md text-sm leading-[1.7] text-muted">
                Todas las fechas corresponden a la zona horaria de la plataforma OCS. El seguimiento
                de la propuesta es responsabilidad del autor.
              </p>
            </TextReveal>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {dates.map((item, index) => (
              <Reveal key={item.label} delay={(index % 3) * 0.06} y={16} blur={false} className="h-full">
              <div
                className={`flex h-full flex-col rounded-[1.5rem] border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft ${
                  item.state === "highlight"
                    ? "border-forest bg-forest text-paper"
                    : item.state === "active"
                      ? "border-moss/40 bg-white/70"
                      : "border-line/70 bg-white/60"
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className={`font-display text-2xl font-normal ${item.state === "highlight" ? "text-lime" : "text-ink"}`}>
                    {item.date}
                  </p>
                  <span className={`text-2xs font-semibold tracking-wider ${item.state === "highlight" ? "text-paper/50" : "text-muted"}`}>
                    {item.year}
                  </span>
                </div>
                <p className={`mt-3 text-sm font-semibold ${item.state === "highlight" ? "text-paper" : "text-ink"}`}>
                  {item.label}
                </p>
                <p className={`mt-1 text-xs ${item.state === "highlight" ? "text-paper/60" : "text-muted"}`}>
                  {item.detail}
                </p>
                {item.state === "active" && (
                  <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-sage px-2.5 py-1 text-2xs font-semibold text-forest uppercase">
                    <span className="size-1.5 rounded-full bg-moss" /> En curso
                  </span>
                )}
              </div>
              </Reveal>
            ))}
          </div>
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

      {/* Sedes */}
      <section id="sedes" className="scroll-mt-32 border-y border-line/70 bg-sage/40">
        <div className="mx-auto w-full max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <TextReveal>
              <p className="text-2xs font-semibold tracking-[0.22em] text-forest/60 uppercase">
                Sedes 2027
              </p>
              <h2 className="mt-3 font-display text-3xl font-normal tracking-[-0.02em] text-forest-deep sm:text-4xl">
                Una conferencia, <span className="font-semibold text-forest italic">cuatro campus</span>.
              </h2>
            </TextReveal>
            <TextReveal delay={0.08}>
              <p className="max-w-sm text-sm leading-[1.7] text-forest/70">
                Las jornadas se realizan presencialmente en cada universidad y se transmiten en vivo
                por YouTube.
              </p>
            </TextReveal>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {venues.map((venue, index) => (
              <Reveal key={venue.university} delay={index * 0.06} y={16} blur={false} className="h-full">
              <div className="flex h-full flex-col rounded-[1.5rem] border border-forest/10 bg-paper/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                <span className="font-display text-3xl font-semibold tracking-[-0.02em] text-forest">
                  {venue.university}
                </span>
                <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-ink">
                  <MapPin className="size-3.5 text-moss" />
                  {venue.city}
                </p>
                <p className="mt-2 text-sm leading-[1.7] text-muted">{venue.name}</p>
                <span className="mt-auto pt-6 text-2xs font-semibold tracking-[0.14em] text-moss uppercase">
                  {venue.role}
                </span>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Participación */}
      <section id="participacion" className="mx-auto w-full max-w-7xl scroll-mt-32 px-5 py-20 lg:px-8 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div>
            <TextReveal>
              <p className="text-2xs font-semibold tracking-[0.22em] text-moss uppercase">
                Convocatoria
              </p>
              <h2 className="mt-3 font-display text-3xl font-normal tracking-[-0.02em] text-ink sm:text-4xl">
                Cómo <span className="font-semibold text-moss italic">participar</span>
              </h2>
              <p className="mt-4 max-w-lg text-[15px] leading-[1.75] text-muted">
                Dirigido a académicos, investigadores, profesionales y estudiantes de distintas áreas
                que contribuyan a la cooperación académica y la sostenibilidad regional.
              </p>
            </TextReveal>

            <Reveal delay={0.08} y={18} blur={false}>
            <ol className="mt-9 space-y-6">
              {steps.map((step, index) => (
                <li key={step.n} className="flex gap-5">
                  <span className="font-display text-2xl leading-none font-light text-moss/50">
                    {step.n}
                  </span>
                  <div className="border-l border-line/70 pl-5">
                    <h3 className="text-sm font-semibold text-ink">{step.title}</h3>
                    <p className="mt-1.5 max-w-md text-sm leading-[1.7] text-muted">{step.desc}</p>
                  </div>
                  {index === steps.length - 1 && (
                    <Check className="mt-1 size-4 shrink-0 text-moss" aria-hidden="true" />
                  )}
                </li>
              ))}
            </ol>
            </Reveal>
          </div>

          <Reveal delay={0.1} y={20} blur={false} className="space-y-5">
            <div id="registro" className="scroll-mt-32 rounded-[1.75rem] bg-forest p-7 text-paper sm:p-8">
              <div className="flex items-center justify-between">
                <p className="text-2xs font-semibold tracking-[0.2em] text-lime uppercase">
                  Registro
                </p>
                <FileText className="size-5 text-paper/40" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-normal">Cuotas de participación</h3>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-paper/10 bg-paper/[0.04] p-4">
                  <p className="text-2xs tracking-wide text-paper/50 uppercase">Estudiante</p>
                  <p className="mt-2 font-display text-3xl font-normal">
                    $30 <span className="text-sm text-paper/50">USD</span>
                  </p>
                </div>
                <div className="rounded-xl border border-paper/10 bg-paper/[0.04] p-4">
                  <p className="text-2xs tracking-wide text-paper/50 uppercase">Profesor</p>
                  <p className="mt-2 font-display text-3xl font-normal">
                    $60 <span className="text-sm text-paper/50">USD</span>
                  </p>
                </div>
              </div>
              <p className="mt-5 text-[13px] leading-[1.7] text-paper/55">
                Pago mediante ECOPASS. Envía el comprobante a{" "}
                <a href="mailto:contacto@americasustentable.cl" className="font-medium text-lime underline-offset-2 hover:underline">
                  contacto@americasustentable.cl
                </a>
                .
              </p>
              <a
                href="https://econferencias.uacj.mx/ocs/index.php/ciamericasustentable/vicias2027"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-lime px-5 py-3 text-sm font-semibold text-forest-deep transition-colors hover:bg-lime-deep"
              >
                Ir a la plataforma OCS <ArrowUpRight className="size-4" />
              </a>
            </div>

            <div className="rounded-[1.5rem] border border-line/70 bg-white/60 p-7">
              <p className="text-2xs font-semibold tracking-[0.2em] text-muted uppercase">
                Reglas de participación
              </p>
              <ul className="mt-4 space-y-2.5">
                {rules.map((rule) => (
                  <li key={rule} className="flex gap-2.5 text-sm leading-[1.7] text-ink-soft">
                    <span className="mt-1.5 size-1 shrink-0 rounded-full bg-moss" />
                    {rule}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-start gap-3 rounded-[1.5rem] border border-line/70 bg-cream/30 p-5 text-sm leading-[1.7] text-ink-soft">
              <Users className="mt-0.5 size-4 shrink-0 text-moss" />
              <p>
                La conferencia convoca actualmente a más de 27 universidades y a 10.700 personas
                vinculadas con la investigación en sostenibilidad.
              </p>
            </div>
          </Reveal>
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
                  oficial: 11 de octubre de 2027.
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
                  UST Santiago de Chile. El streaming se transmite por el canal oficial de YouTube.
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

      {/* Comités */}
      <section id="comites" className="mx-auto w-full max-w-7xl scroll-mt-32 px-5 py-20 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal y={18} blur={false}>
            <p className="text-2xs font-semibold tracking-[0.22em] text-moss uppercase">
              Gobernanza
            </p>
            <h2 className="mt-3 font-display text-3xl font-normal tracking-[-0.02em] text-ink sm:text-4xl">
              Comités
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              La conferencia se sostiene en un comité permanente interinstitucional y un comité
              organizador por edición.
            </p>
            <div className="mt-8 rounded-[1.5rem] border border-line/70 bg-cream/40 p-5">
              <p className="text-2xs font-semibold tracking-[0.18em] text-muted uppercase">
                Contacto oficial
              </p>
              <a
                href="mailto:contacto@americasustentable.cl"
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-moss"
              >
                <Mail className="size-4" /> contacto@americasustentable.cl
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08} y={18} blur={false} className="grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="text-2xs font-semibold tracking-[0.2em] text-ink uppercase">
                Comité permanente
              </h3>
              <ul className="mt-4 divide-y divide-line/70 border-t border-line/70">
                {committee.map((person) => (
                  <li key={person.name} className="py-3">
                    <p className="text-sm font-medium text-ink">{person.name}</p>
                    <p className="mt-0.5 text-2xs text-muted">{person.org}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-2xs font-semibold tracking-[0.2em] text-ink uppercase">
                Organizador 2027
              </h3>
              <ul className="mt-4 divide-y divide-line/70 border-t border-line/70">
                {organizing.map((person) => (
                  <li key={person.name} className="py-3">
                    <p className="text-sm font-medium text-ink">{person.name}</p>
                    <p className="mt-0.5 text-2xs text-muted">{person.org}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Organizan + FAQ */}
      <section className="border-t border-line/70 bg-cream/30">
        <div className="mx-auto grid w-full max-w-7xl gap-14 px-5 py-20 lg:grid-cols-[1fr_1.1fr] lg:px-8 lg:py-24">
          <Reveal y={18} blur={false}>
            <p className="text-2xs font-semibold tracking-[0.22em] text-moss uppercase">
              Organizan
            </p>
            <h2 className="mt-3 font-display text-3xl font-normal tracking-[-0.02em] text-ink">
              Universidades coorganizadoras
            </h2>
            <div className="mt-7 grid grid-cols-2 gap-3">
              {[
                { short: "UST", name: "Universidad Santo Tomás · Chile", src: "/brand/ust.png", width: 166, height: 232 },
                { short: "UNAB", name: "Universidad Andrés Bello · Chile", src: "/brand/unab.png", width: 265, height: 227 },
                { short: "UACJ", name: "Universidad Autónoma de Ciudad Juárez · México", src: "/brand/uacj.png", width: 139, height: 228 },
                { short: "UABC", name: "Universidad Autónoma de Baja California · México", src: "/brand/uabc.png", width: 158, height: 233 },
              ].map((org) => (
                <div key={org.short} className="flex flex-col rounded-xl border border-line/70 bg-white/70 p-4">
                  <div className="flex h-16 items-center">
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
            <p className="mt-6 text-2xs leading-relaxed text-muted">
              Ediciones anteriores sumaron a USMA (Panamá), UTADEO (Colombia) y ULIMA (Perú).
            </p>
          </Reveal>

          <Reveal delay={0.08} y={18} blur={false}>
            <p className="text-2xs font-semibold tracking-[0.22em] text-moss uppercase">
              Preguntas frecuentes
            </p>
            <h2 className="mt-3 font-display text-3xl font-normal tracking-[-0.02em] text-ink">
              Antes de postular
            </h2>
            <div className="mt-7 divide-y divide-line/70 border-y border-line/70">
              {faqs.map((faq) => (
                <details key={faq.q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-ink">
                    {faq.q}
                    <span className="grid size-6 shrink-0 place-items-center rounded-full border border-line/70 text-muted transition-transform group-open:rotate-45">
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

      {/* CTA */}
      <section className="mx-auto w-full max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        <Reveal y={20} blur={false}>
          <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-line/70 bg-gradient-to-br from-cream/80 to-paper px-8 py-10 sm:flex-row sm:items-center sm:px-10">
            <div>
              <h2 className="font-display text-2xl font-normal tracking-[-0.02em] text-ink sm:text-3xl">
                ¿Listo para <span className="font-semibold text-moss italic">postular</span>?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Recepción de resúmenes hasta el 1 de septiembre de 2027.
              </p>
            </div>
            <a
              href="https://econferencias.uacj.mx/ocs/index.php/ciamericasustentable/vicias2027"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-paper transition-all duration-300 hover:-translate-y-0.5 hover:bg-moss"
            >
              Registrar trabajo <ArrowUpRight className="size-4" />
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
