"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Clock,
  Monitor,
  Search,
  Users,
} from "lucide-react";
import {
  categories,
  categoryStyles,
  courses,
  type CourseCategory,
} from "@/lib/courses";

type Filter = CourseCategory | "Todos";

export function CoursesExplorer() {
  const [active, setActive] = useState<Filter>("Todos");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesCategory = active === "Todos" || course.category === active;
      const matchesQuery =
        q.length === 0 ||
        course.title.toLowerCase().includes(q) ||
        course.summary.toLowerCase().includes(q) ||
        course.instructor.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [active, query]);

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
          {categories.map((category) => {
            const selected = active === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                className={`shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  selected
                    ? "border-forest bg-forest text-paper"
                    : "border-line bg-paper text-ink-soft hover:border-moss/40 hover:text-ink"
                }`}
                aria-pressed={selected}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar curso o relator..."
            aria-label="Buscar curso"
            className="w-full rounded-full border border-line bg-paper py-2.5 pr-4 pl-10 text-sm text-ink placeholder:text-muted/70 focus:border-moss focus:outline-none"
          />
        </div>
      </div>

      <p className="mt-5 text-xs text-muted">
        {filtered.length} {filtered.length === 1 ? "curso" : "cursos"}
        {active !== "Todos" && ` en ${active}`}
        {query && ` para “${query}”`}
      </p>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-line bg-cream/40 p-12 text-center">
          <p className="font-display text-xl text-ink">Sin resultados</p>
          <p className="mt-2 text-sm text-muted">Prueba con otra categoría o término de búsqueda.</p>
          <button
            type="button"
            onClick={() => {
              setActive("Todos");
              setQuery("");
            }}
            className="mt-5 rounded-full border border-ink/20 px-4 py-2 text-xs font-semibold text-ink hover:bg-paper"
          >
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((course) => {
            const styles = categoryStyles[course.category];
            return (
              <article
                key={course.id}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-paper p-6 transition-all duration-300 hover:-translate-y-1 hover:border-moss/30 hover:shadow-[0_24px_50px_-34px_rgba(19,37,31,0.5)]"
              >
                <span className={`absolute inset-x-0 top-0 h-[3px] ${styles.bar}`} aria-hidden="true" />
                <div className="flex items-center justify-between gap-3">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.58rem] font-semibold tracking-wide uppercase ${styles.chip}`}>
                    <span className={`size-1 rounded-full ${styles.dot}`} />
                    {course.category}
                  </span>
                  <span className="text-[0.6rem] font-semibold tracking-wide text-muted uppercase">
                    {course.level}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-[1.35rem] leading-snug font-medium text-ink">
                  {course.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">{course.summary}</p>

                <div className="mt-5 grid grid-cols-2 gap-2 border-t border-line pt-4 text-[0.68rem] text-ink-soft">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="size-3.5 text-moss" /> {course.hours} horas
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Monitor className="size-3.5 text-moss" /> {course.modality}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="size-3.5 text-moss" /> {course.start}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="size-3.5 text-moss" />
                    {course.seats > 100 ? "Cupos abiertos" : `${course.seats} cupos`}
                  </span>
                </div>

                <div className="mt-5 flex items-end justify-between">
                  <div>
                    <p className="text-[0.58rem] tracking-wide text-muted uppercase">Inversión</p>
                    <p className="font-display text-xl font-medium text-ink">
                      USD {course.price}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-full bg-cream px-4 py-2 text-xs font-semibold text-forest transition-colors group-hover:bg-forest group-hover:text-paper"
                  >
                    Ver programa <ArrowUpRight className="size-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
