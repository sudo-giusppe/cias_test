"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Bell,
  Building2,
  ChevronDown,
  FileCheck2,
  HeartHandshake,
  Info,
  LayoutDashboard,
  Leaf,
  Menu,
  Recycle,
  Search,
  Settings,
  ShieldAlert,
  X,
} from "lucide-react";
import type { ModuleId } from "@/lib/gestion";
import { DemoNotifyProvider } from "@/components/gestion/ui";
import { ResumenModule } from "@/components/gestion/resumen";
import { RepModule } from "@/components/gestion/rep";
import { LcaModule } from "@/components/gestion/lca";
import { RiesgoModule } from "@/components/gestion/riesgo";
import { HumanitariaModule } from "@/components/gestion/humanitaria";
import { CumplimientoModule } from "@/components/gestion/cumplimiento";

const operation = [
  { id: "resumen" as ModuleId, label: "Resumen", icon: LayoutDashboard },
  { id: "rep" as ModuleId, label: "Cumplimiento REP", icon: Recycle },
  { id: "lca" as ModuleId, label: "Ciclo de vida", icon: Leaf },
  { id: "riesgo" as ModuleId, label: "Matriz de riesgo", icon: ShieldAlert },
  { id: "humanitaria" as ModuleId, label: "Gestión humanitaria", icon: HeartHandshake },
];

const system = [
  { id: "cumplimiento" as ModuleId, label: "Marco normativo", icon: FileCheck2 },
];

const titles: Record<ModuleId, string> = {
  resumen: "Resumen",
  rep: "Cumplimiento REP",
  lca: "Ciclo de vida",
  riesgo: "Matriz de riesgo",
  humanitaria: "Gestión humanitaria",
  cumplimiento: "Marco normativo",
};

const moduleIds = Object.keys(titles) as ModuleId[];

export function GestionApp() {
  const [active, setActive] = useState<ModuleId>("resumen");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const notify = useCallback((label?: string) => {
    const message = label
      ? `"${label}" está deshabilitado en modo demostración.`
      : "Esta acción está deshabilitada en modo demostración.";
    setNotice(message);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setNotice(null), 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    function applyHash() {
      const hash = window.location.hash.replace("#", "") as ModuleId;
      if (moduleIds.includes(hash)) setActive(hash);
    }
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, []);

  function navigate(id: ModuleId) {
    setActive(id);
    setMobileOpen(false);
    window.history.replaceState(null, "", `#${id}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const navGroups = [
    { label: "Operación", items: operation },
    { label: "Sistema", items: system },
  ];

  return (
    <DemoNotifyProvider value={notify}>
      <div className="min-h-dvh bg-app-bg">
        <div className="brand-stripe fixed inset-x-0 top-0 z-[60] h-1" aria-hidden="true" />
        {mobileOpen && (
          <button
            type="button"
            aria-label="Cerrar menú"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 top-1 z-40 bg-forest-deep/50 backdrop-blur-sm lg:hidden"
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed inset-x-0 top-1 bottom-0 left-0 z-50 flex w-[16.5rem] flex-col bg-forest-deep text-paper transition-transform duration-300 lg:translate-x-0 ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-5 pt-5 pb-4">
            <Link href="/" className="group flex items-center gap-2.5" aria-label="Volver al sitio de América Sustentable">
              <Image
                src="/brand/cas-logo.png"
                alt=""
                width={272}
                height={267}
                className="size-9 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <span className="flex flex-col">
                <span className="text-[0.875rem] leading-tight font-semibold">América Sustentable</span>
                <span className="mt-0.5 text-2xs font-semibold tracking-[0.18em] text-lime uppercase">
                  Software de gestión
                </span>
              </span>
            </Link>
            <button
              type="button"
              aria-label="Cerrar menú"
              onClick={() => setMobileOpen(false)}
              className="grid size-8 place-items-center rounded-lg text-paper/60 hover:bg-paper/10 lg:hidden"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="px-3">
            <button
              type="button"
              onClick={() => notify("Cambiar organización")}
              className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl border border-paper/10 bg-paper/[0.06] px-3 py-2.5 text-left transition-colors hover:bg-paper/10"
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-lime/15 text-lime">
                <Building2 className="size-3.5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs leading-snug font-semibold">Municipalidad de Viña del Mar</span>
                <span className="block text-2xs text-paper/55">Plan de gestión 2026</span>
              </span>
              <ChevronDown className="size-3 shrink-0 text-paper/45" />
            </button>
          </div>

          <nav aria-label="Módulos de gestión" className="mt-5 flex-1 overflow-y-auto px-3 pb-4">
            {navGroups.map((group) => (
              <div key={group.label} className="mb-5">
                <p className="px-3 pb-2 text-2xs font-semibold tracking-[0.18em] text-paper/45 uppercase">
                  {group.label}
                </p>
                <ul className="space-y-0.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = active === item.id;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => navigate(item.id)}
                          aria-current={isActive ? "page" : undefined}
                          className={`relative flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                            isActive
                              ? "bg-paper/10 text-paper"
                              : "text-paper/65 hover:bg-paper/[0.06] hover:text-paper"
                          }`}
                        >
                          {isActive && (
                            <span className="absolute top-1/2 left-0 h-4 w-0.5 -translate-y-1/2 rounded-full bg-lime" />
                          )}
                          <Icon className={`size-4 ${isActive ? "text-lime" : "text-paper/45"}`} />
                          {item.label}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>

          <div className="border-t border-paper/10 px-3 py-3">
            <div className="rounded-xl bg-paper/[0.05] p-3">
              <div className="flex items-center justify-between">
                <span className="text-2xs tracking-wide text-paper/55 uppercase">Estado del sistema</span>
                <span className="text-xs font-semibold text-lime">94%</span>
              </div>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-paper/10">
                <div className="h-full w-[94%] rounded-full bg-lime" />
              </div>
              <p className="mt-2 text-2xs text-paper/45">Datos demo · corte 30 nov 2026</p>
            </div>

            <div className="mt-3 flex items-center gap-2.5 rounded-lg px-1 py-1.5">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-amber text-2xs font-bold text-forest-deep">
                CM
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold">Carla Méndez</p>
                <p className="truncate text-2xs text-paper/50">Encargada ambiental</p>
              </div>
              <button
                type="button"
                aria-label="Configuración"
                onClick={() => notify("Configuración")}
                className="grid size-7 cursor-pointer place-items-center rounded-md text-paper/45 transition-colors hover:bg-paper/10 hover:text-paper"
              >
                <Settings className="size-3.5" />
              </button>
            </div>

            <Link
              href="/"
              className="mt-2 flex items-center gap-2 rounded-lg px-2 py-2 text-xs text-paper/60 transition-colors hover:bg-paper/[0.06] hover:text-paper"
            >
              <ArrowLeft className="size-3.5" /> Volver al sitio
            </Link>
          </div>
        </aside>

        {/* Main */}
        <div className="pt-1 lg:pl-[16.5rem]">
          <header className="sticky top-1 z-30 flex h-14 items-center justify-between gap-4 border-b border-app-line bg-app-bg/90 px-4 backdrop-blur-md lg:px-7">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Abrir menú"
                className="grid size-8 place-items-center rounded-lg border border-app-control bg-white text-ink-soft lg:hidden"
              >
                <Menu className="size-4" />
              </button>
              <nav aria-label="Migas de pan" className="flex items-center gap-2 text-xs">
                <span className="text-muted">Software</span>
                <span className="text-app-line-strong">/</span>
                <span className="font-semibold text-ink">{titles[active]}</span>
              </nav>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="mr-2 hidden rounded-full bg-status-warning-bg px-2.5 py-0.5 text-2xs font-semibold text-status-warning sm:inline">
                Modo demo
              </span>
              <span className="mr-2 hidden text-2xs text-muted md:inline">
                Corte: 30 nov 2026
              </span>
              <button
                type="button"
                aria-label="Buscar"
                onClick={() => notify("Búsqueda")}
                className="grid size-8 cursor-pointer place-items-center rounded-lg text-muted transition-colors hover:bg-white hover:text-ink"
              >
                <Search className="size-4" />
              </button>
              <button
                type="button"
                aria-label="Notificaciones"
                onClick={() => notify("Notificaciones")}
                className="relative grid size-8 cursor-pointer place-items-center rounded-lg text-muted transition-colors hover:bg-white hover:text-ink"
              >
                <Bell className="size-4" />
                <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-status-danger-bar" />
              </button>
              <span className="ml-1 grid size-8 place-items-center rounded-full bg-amber text-2xs font-bold text-forest-deep">
                CM
              </span>
            </div>
          </header>

          <main className="mx-auto max-w-[1480px] px-4 py-5 lg:px-7 lg:py-7">
            {active === "resumen" && <ResumenModule onNavigate={navigate} />}
            {active === "rep" && <RepModule />}
            {active === "lca" && <LcaModule />}
            {active === "riesgo" && <RiesgoModule />}
            {active === "humanitaria" && <HumanitariaModule />}
            {active === "cumplimiento" && <CumplimientoModule />}
          </main>
        </div>

        {notice && (
          <div
            role="status"
            aria-live="polite"
            className="fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-xl border border-paper/10 bg-forest-deep px-4 py-3 text-xs text-paper shadow-xl"
          >
            <Info className="size-4 shrink-0 text-lime" />
            <span>{notice}</span>
            <button
              type="button"
              aria-label="Cerrar aviso"
              onClick={() => setNotice(null)}
              className="ml-1 rounded p-0.5 text-paper/60 hover:text-paper"
            >
              <X className="size-3.5" />
            </button>
          </div>
        )}
      </div>
    </DemoNotifyProvider>
  );
}
