"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { showDevelopmentSections } from "@/lib/features";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/conferencia", label: "Conferencia" },
  ...(showDevelopmentSections
    ? [
        { href: "/cursos", label: "Cursos" },
        { href: "/gestion", label: "Software" },
      ]
    : []),
  { href: "/biblioteca", label: "Biblioteca" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50">
        <div className="border-b border-line/70 bg-paper/85 backdrop-blur-xl">
          <div className="mx-auto flex h-[4.5rem] w-full max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
            <Logo />

            <nav aria-label="Navegación principal" className="hidden items-center gap-1 md:flex">
              {links.map((link) => {
                const active =
                  link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                      active
                        ? "font-semibold text-forest"
                        : "font-medium text-ink-soft hover:text-ink"
                    }`}
                  >
                    {link.label}
                    {active && (
                      <span className="absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-moss" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href="/conferencia#fechas"
                className="hidden flex-col items-center justify-center rounded-full bg-forest px-5 py-2 text-paper transition-all duration-300 hover:-translate-y-0.5 hover:bg-moss sm:inline-flex"
              >
                <span className="text-sm leading-none font-semibold">Convocatoria</span>
                <span className="mt-0.5 text-2xs leading-none font-semibold tracking-[0.14em] text-lime">
                  2027
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-label={open ? "Cerrar menú" : "Abrir menú"}
                className="grid size-10 place-items-center rounded-full border border-line bg-white/60 text-ink transition-colors hover:bg-white md:hidden"
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </div>

          {open && (
            <div className="border-t border-line/70 bg-paper px-5 pt-3 pb-5 md:hidden">
              <nav aria-label="Navegación móvil" className="flex flex-col">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-line/60 py-3 text-base font-medium text-ink last:border-0"
                  >
                    {link.label}
                    <ArrowUpRight className="size-4 text-muted" />
                  </Link>
                ))}
              </nav>
              <Link
                href="/conferencia#fechas"
                onClick={() => setOpen(false)}
                className="mt-4 flex flex-col items-center justify-center rounded-full bg-forest px-5 py-3 text-paper"
              >
                <span className="text-sm leading-none font-semibold">Convocatoria</span>
                <span className="mt-0.5 text-2xs leading-none font-semibold tracking-[0.14em] text-lime">
                  2027
                </span>
              </Link>
            </div>
          )}
        </div>
        <div className="brand-stripe h-[3px] w-full" aria-hidden="true" />
      </header>
    </>
  );
}
