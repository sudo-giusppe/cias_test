import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/logo";

const columns = [
  {
    title: "Explora",
    links: [
      { label: "Inicio", href: "/" },
      { label: "Conferencia CIAS 2027", href: "/conferencia" },
      { label: "Cursos y capacitación", href: "/cursos" },
      { label: "Software", href: "/gestion" },
    ],
  },
  {
    title: "Conferencia",
    links: [
      { label: "Convocatoria", href: "/conferencia#participacion" },
      { label: "Fechas clave", href: "/conferencia#fechas" },
      { label: "Líneas temáticas", href: "/conferencia#lineas" },
      { label: "Programa", href: "/conferencia#programa" },
    ],
  },
  {
    title: "Contacto",
    links: [
      { label: "con.asustentable@uacj.mx", href: "mailto:con.asustentable@uacj.mx" },
      { label: "YouTube @americasustentable", href: "https://www.youtube.com/@americasustentable" },
      { label: "Postular en OCS UACJ", href: "https://econferencias.uacj.mx/ocs/index.php/ciamericasustentable/vicias2027" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-paper/10 bg-forest-deep text-paper">
      <div className="brand-stripe h-1 w-full" aria-hidden="true" />
      <div className="mx-auto w-full max-w-7xl px-5 py-14 lg:px-8 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div className="max-w-sm">
            <Logo tone="dark" />
            <p className="mt-5 text-sm leading-relaxed text-paper/60">
              Investigación, formación y gestión para sociedades más sostenibles y resilientes en
              América Latina.
            </p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-paper/15 px-3 py-1.5 text-[0.65rem] tracking-[0.16em] text-paper/50 uppercase">
              <span className="size-1.5 rounded-full bg-lime" />
              Red activa desde 2021
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-[0.65rem] font-semibold tracking-[0.2em] text-paper/40 uppercase">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-start gap-1.5 text-sm text-paper/70 transition-colors hover:text-lime"
                      >
                        {link.label}
                        {link.href.startsWith("http") && (
                          <ArrowUpRight className="mt-0.5 size-3 shrink-0 opacity-50 transition-opacity group-hover:opacity-100" />
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 rounded-2xl bg-paper px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[0.6rem] font-semibold tracking-[0.18em] text-muted uppercase">
              Universidades coorganizadoras
            </p>
            <p className="mt-1 text-sm font-medium text-ink">Chile · México</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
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
                className="h-12 w-auto object-contain"
              />
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-paper/10 pt-6 text-xs text-paper/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 América Sustentable. Mockup de demostración.</p>
          <p>Red CIAS · Chile · México</p>
        </div>
      </div>
    </footer>
  );
}
