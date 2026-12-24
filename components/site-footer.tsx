import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/logo";
import { showDevelopmentSections } from "@/lib/features";

const columns = [
  {
    title: "Explora",
    links: [
      { label: "Inicio", href: "/" },
      { label: "Conferencia CIAS 2027", href: "/conferencia" },
      ...(showDevelopmentSections
        ? [
            { label: "Cursos y capacitación", href: "/cursos" },
            { label: "Software", href: "/gestion" },
          ]
        : []),
      { label: "Biblioteca de papers", href: "/biblioteca" },
    ],
  },
  {
    title: "Conferencia",
    links: [
      { label: "Convocatoria", href: "/conferencia#fechas" },
      { label: "Fechas clave", href: "/conferencia#fechas" },
      { label: "Líneas temáticas", href: "/conferencia#lineas" },
      { label: "Programa", href: "/conferencia#programa" },
    ],
  },
  {
    title: "Contacto",
    links: [
      { label: "contacto@americasustentable.cl", href: "mailto:contacto@americasustentable.cl" },
      { label: "YouTube @americasustentable", href: "https://www.youtube.com/@americasustentable" },
      { label: "Convocatoria 2027", href: "https://econferencias.uacj.mx/ocs/index.php/ciamericasustentable/vicias2027" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line/70 bg-cream/40">
      <div className="mx-auto w-full max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-6 text-[15px] leading-[1.75] text-ink-soft">
              Investigación, formación y gestión para sociedades más{" "}
              <span className="font-display font-semibold text-moss italic">resilientes</span> en
              América Latina.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-2xs font-semibold tracking-[0.2em] text-muted uppercase">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-start gap-1.5 text-sm text-ink-soft transition-colors hover:text-forest"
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

      </div>
    </footer>
  );
}
