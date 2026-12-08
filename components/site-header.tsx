"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/conferencia", label: "Conferencia" },
  { href: "/cursos", label: "Cursos" },
  { href: "/gestion", label: "Software" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="flex items-center justify-center gap-2 bg-forest px-4 py-2 text-center text-[0.68rem] tracking-wide text-paper/80 uppercase">
        <span className="hidden size-1.5 rounded-full bg-lime sm:block" />
        <span>
          VII CIAS 2027 · 20 y 21 de octubre · Postulaciones abiertas hasta el 1 de septiembre de 2027
        </span>
        <Link
          href="/conferencia#fechas"
          className="hidden items-center gap-1 font-semibold text-lime hover:underline sm:inline-flex"
        >
          Ver fechas <ArrowUpRight className="size-3" />
        </Link>
      </div>

      <div className="border-b border-line/80 bg-paper/85 backdrop-blur-xl">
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
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-cream text-forest"
                      : "text-ink-soft hover:bg-cream/70 hover:text-ink"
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
              href="/conferencia#registro"
              className="hidden rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-moss sm:inline-flex"
            >
              Postular a CIAS
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              className="grid size-10 place-items-center rounded-full border border-line text-ink md:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-line bg-paper px-5 pt-3 pb-5 md:hidden">
            <nav aria-label="Navegación móvil" className="flex flex-col">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-line/70 py-3 text-base font-medium text-ink last:border-0"
                >
                  {link.label}
                  <ArrowUpRight className="size-4 text-muted" />
                </Link>
              ))}
            </nav>
            <Link
              href="/conferencia#registro"
              onClick={() => setOpen(false)}
              className="mt-4 flex items-center justify-center rounded-full bg-forest px-5 py-3 text-sm font-semibold text-paper"
            >
              Postular a CIAS 2027
            </Link>
          </div>
        )}
      </div>
      <div className="brand-stripe h-[3px] w-full" aria-hidden="true" />
    </header>
  );
}
