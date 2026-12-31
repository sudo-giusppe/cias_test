"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Globe2,
  MapPin,
  X,
} from "lucide-react";
import { Reveal, TextReveal } from "@/components/reveal";

const softEase = [0.22, 1, 0.36, 1] as const;

function HitosColumns({ expanded = false }: { expanded?: boolean }) {
  const header = expanded
    ? "flex items-center justify-between gap-4 pr-12"
    : "flex items-center justify-between gap-4";
  const headerLabel = expanded
    ? "text-sm font-semibold tracking-[0.18em] text-muted uppercase"
    : "text-xs font-semibold tracking-[0.18em] text-muted uppercase";
  const badge = expanded
    ? "rounded-full bg-sage px-3.5 py-1.5 text-sm font-semibold text-forest uppercase"
    : "rounded-full bg-sage px-3 py-1 text-xs font-semibold text-forest uppercase";
  const grid = expanded
    ? "mt-8 grid flex-1 gap-8 sm:grid-cols-2 sm:gap-0"
    : "mt-6 grid flex-1 gap-7 sm:grid-cols-2 sm:gap-0";
  const leftCol = expanded ? "flex flex-col sm:pr-10" : "flex flex-col sm:pr-6";
  const rightCol = expanded
    ? "flex flex-col border-t-[5px] border-muted/60 pt-8 sm:border-t-0 sm:border-l-[5px] sm:pt-0 sm:pl-10"
    : "flex flex-col border-t-[5px] border-muted/60 pt-6 sm:border-t-0 sm:border-l-[5px] sm:pt-0 sm:pl-6";
  const eyebrow = expanded
    ? "text-sm font-semibold tracking-[0.16em] text-moss uppercase"
    : "text-xs font-semibold tracking-[0.16em] text-moss uppercase";
  const title = expanded
    ? "mt-2 font-display text-3xl leading-tight font-normal tracking-[-0.02em] text-ink xl:text-4xl"
    : "mt-1.5 font-display text-2xl leading-tight font-normal tracking-[-0.02em] text-ink";
  const list = expanded ? "mt-8 space-y-6" : "mt-5 space-y-4";
  const row = expanded ? "flex items-start gap-4" : "flex items-start gap-3";
  const dateCell = expanded
    ? "w-24 shrink-0 border-r border-muted/60 pr-4 font-display text-xl leading-snug font-normal text-ink"
    : "w-16 shrink-0 border-r border-muted/60 pr-3 font-display text-base leading-snug font-normal text-ink";
  const dateCellHighlight = expanded
    ? "w-24 shrink-0 border-r border-muted/60 pr-4 font-display text-xl leading-snug font-semibold text-moss"
    : "w-16 shrink-0 border-r border-muted/60 pr-3 font-display text-base leading-snug font-semibold text-moss";
  const dateSub = expanded
    ? "block font-sans text-sm text-muted"
    : "block font-sans text-xs text-muted";
  const dateHighlightSpan = expanded
    ? "block text-xl font-semibold text-moss"
    : "block font-semibold text-moss";
  const itemTitle = expanded
    ? "text-base font-semibold text-ink"
    : "text-sm font-semibold text-ink";
  const itemDesc = expanded ? "mt-1 text-sm text-muted" : "mt-0.5 text-xs text-muted";
  const buttonWrap = expanded ? "mt-auto pt-10" : "mt-auto pt-7";
  const buttonClass = expanded
    ? "inline-flex w-full items-center justify-center gap-2 rounded-full border border-line/70 bg-white px-5 py-4 text-base font-semibold whitespace-nowrap text-forest shadow-[0_14px_30px_-20px_rgba(20,53,30,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-cream"
    : "inline-flex w-full items-center justify-center gap-2 rounded-full border border-line/70 bg-white px-4 py-4 text-sm font-semibold whitespace-nowrap text-forest shadow-[0_14px_30px_-20px_rgba(20,53,30,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-cream";
  const secondaryLink = expanded
    ? "mt-4 inline-flex w-full items-center justify-center gap-1.5 text-base font-semibold text-moss transition-colors hover:text-forest"
    : "mt-3 inline-flex w-full items-center justify-center gap-1.5 text-sm font-semibold text-moss transition-colors hover:text-forest";
  const iconClass = expanded ? "size-5" : "size-4";

  return (
    <>
      <div className={header}>
        <p className={headerLabel}>Próximos hitos</p>
        <span className={badge}>Convocatoria abierta</span>
      </div>

      <div className={grid}>
        <div className={leftCol}>
          <p className={eyebrow}>Investigadores</p>
          <h2 className={title}>Trabajos de investigación</h2>

          <dl className={list}>
            <div className={row}>
              <dt className={dateCell}>
                <span className="block">01/06</span>
                <span className={dateSub}>al 01/09</span>
              </dt>
              <dd>
                <p className={itemTitle}>Envío de resúmenes</p>
                <p className={itemDesc}>Convocatoria</p>
              </dd>
            </div>
            <div className={row}>
              <dt className={dateCell}>15/09</dt>
              <dd>
                <p className={itemTitle}>Aceptación de resúmenes</p>
                <p className={itemDesc}>Notificación por correo</p>
              </dd>
            </div>
            <div className={row}>
              <dt className={dateCell}>30/09</dt>
              <dd>
                <p className={itemTitle}>Envío de artículo completo</p>
                <p className={itemDesc}>Autores aceptados</p>
              </dd>
            </div>
            <div className={row}>
              <dt className={dateCell}>
                <span className="block">20/10</span>
                <span className={dateSub}>al 21/10</span>
              </dt>
              <dd>
                <p className={itemTitle}>Conferencia y presentaciones</p>
                <p className={itemDesc}>Híbrida</p>
              </dd>
            </div>
          </dl>

          <div className={buttonWrap}>
            <a
              href="https://econferencias.uacj.mx/ocs/index.php/ciamericasustentable/vicias2027"
              target="_blank"
              rel="noreferrer"
              className={buttonClass}
            >
              Convocatoria 2027 <ArrowUpRight className={iconClass} />
            </a>
          </div>
        </div>

        <div className={rightCol}>
          <p className={eyebrow}>Estudiantes</p>
          <h2 className={title}>Rally Sustentable</h2>

          <dl className={list}>
            <div className={row}>
              <dt className={dateCell}>
                <span className={dateHighlightSpan}>18/08</span>
                <span className={dateSub}>al 30/09</span>
              </dt>
              <dd>
                <p className={itemTitle}>Registro de equipos</p>
                <p className={itemDesc}>Equipos estudiantiles</p>
              </dd>
            </div>
            <div className={row}>
              <dt className={dateCellHighlight}>01/10</dt>
              <dd>
                <p className={itemTitle}>Kickoff</p>
                <p className={itemDesc}>Presentación y elección del desafío</p>
              </dd>
            </div>
            <div className={row}>
              <dt className={dateCell}>15/10</dt>
              <dd>
                <p className={itemTitle}>Entrega de video</p>
                <p className={itemDesc}>Propuesta del equipo</p>
              </dd>
            </div>
            <div className={row}>
              <dt className={dateCell}>21/10</dt>
              <dd>
                <p className={itemTitle}>Resultados y premiación</p>
                <p className={itemDesc}>Cierre del rally</p>
              </dd>
            </div>
          </dl>

          <div className={buttonWrap}>
            <a href="/conferencia/registro-equipos" className={buttonClass}>
              Rally Sustentable 2027 <ArrowUpRight className={iconClass} />
            </a>
            <Link href="/rally" className={secondaryLink}>
              Conocer el Rally <ArrowRight className={iconClass} />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export function ConferenciaHero() {
  const [expanded, setExpanded] = useState(false);

  function close() {
    setExpanded(false);
    if (window.location.hash === "#fechas") {
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${window.location.search}`,
      );
    }
  }

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === "#fechas") {
        setExpanded(true);
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  useEffect(() => {
    if (!expanded) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [expanded]);

  return (
    <div
      id="fechas"
      className="relative mt-10 grid scroll-mt-32 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center"
    >
      <AnimatePresence initial={false} mode="popLayout">
        {!expanded && (
          <motion.div
            key="hero-copy"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.3, ease: softEase }}
            className="flex flex-col justify-center"
          >
            <TextReveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-line/70 bg-white/60 px-3.5 py-1.5 text-2xs font-semibold tracking-[0.18em] text-moss uppercase backdrop-blur">
                <span className="size-1.5 rounded-full bg-lime-deep" />
                VII edición · 2027
              </div>
            </TextReveal>

            <TextReveal delay={0.06}>
              <h1 className="mt-6 font-display text-[2.5rem] leading-[1.04] font-normal tracking-[-0.02em] text-ink sm:text-5xl lg:text-[2.7rem] xl:text-[3.25rem]">
                Conferencia Internacional{" "}
                <span className="font-semibold text-moss italic sm:whitespace-nowrap">
                  América Sustentable
                </span>
              </h1>
            </TextReveal>

            <TextReveal delay={0.12}>
              <p className="mt-6 max-w-lg text-sm leading-[1.7] text-ink-soft sm:text-[15px]">
                El encuentro académico y científico de referencia en sostenibilidad de la región.
                Investigadores, académicos, profesionales y estudiantes de América Latina comparten
                conocimiento, experiencias y propuestas para sociedades más resilientes.
              </p>
            </TextReveal>

            <TextReveal delay={0.16}>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-soft sm:text-sm">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="size-4 text-moss" />
                  20 y 21 de octubre, 2027
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="size-4 text-moss" />
                  Híbrida
                </span>
                <span className="inline-flex items-center gap-2">
                  <Globe2 className="size-4 text-moss" />
                  Español
                </span>
              </div>
            </TextReveal>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        layout
        transition={{ layout: { duration: 0.5, ease: softEase } }}
        className={expanded ? "lg:col-span-2" : ""}
      >
        <Reveal
          delay={expanded ? 0 : 0.12}
          y={expanded ? 0 : 22}
          blur={false}
          className={`relative flex flex-col rounded-[1.75rem] border border-line/70 shadow-soft backdrop-blur transition-colors ${
            expanded
              ? "min-h-[32rem] bg-white/85 p-7 sm:p-10 lg:p-12"
              : "min-h-[30rem] bg-white/70 p-8 sm:p-9"
          }`}
        >
          <AnimatePresence>
            {expanded && (
              <motion.button
                type="button"
                onClick={close}
                aria-label="Cerrar próximos hitos"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                className="absolute top-5 right-5 z-10 grid size-10 place-items-center rounded-full border border-line/70 bg-white text-ink shadow-sm transition-colors hover:bg-cream sm:top-7 sm:right-7"
              >
                <X className="size-5" />
              </motion.button>
            )}
          </AnimatePresence>
          <HitosColumns expanded={expanded} />
        </Reveal>
      </motion.div>
    </div>
  );
}
