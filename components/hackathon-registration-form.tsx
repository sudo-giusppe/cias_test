"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Plus, Send } from "lucide-react";

const baseInputClass =
  "w-full rounded-xl border border-line/70 bg-white/80 px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-moss focus:ring-2 focus:ring-sage/60";
const inputClass = `mt-1.5 ${baseInputClass}`;

export function HackathonRegistrationForm() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");
  const [members, setMembers] = useState([
    { name: "", university: "", country: "" },
  ]);

  if (sent) {
    return (
      <div className="rounded-[1.75rem] border border-line/70 bg-white/70 p-7 shadow-soft backdrop-blur sm:p-8">
        <span className="grid size-11 place-items-center rounded-xl bg-sage text-forest">
          <CheckCircle2 className="size-5" />
        </span>
        <h2 className="mt-5 font-display text-2xl font-normal tracking-[-0.02em] text-ink">
          Registro recibido
        </h2>
        <p className="mt-3 text-sm leading-[1.75] text-muted">
          Te contactaremos a{" "}
          <span className="font-medium text-ink">{email || "tu correo"}</span> con el desafío y las
          indicaciones para la entrega del video.
        </p>
        <Link
          href="/conferencia"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-moss"
        >
          Volver a Conferencia <ArrowRight className="size-4" />
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
      className="rounded-[1.75rem] border border-line/70 bg-white/70 p-7 shadow-soft backdrop-blur sm:p-8"
    >
      <p className="text-2xs font-semibold tracking-[0.2em] text-muted uppercase">
        Hackathon Sustentable 2027
      </p>
      <h2 className="mt-2 font-display text-2xl font-normal tracking-[-0.02em] text-ink">
        Datos del equipo
      </h2>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="text-xs font-semibold text-ink-soft sm:col-span-2">
          Nombre del equipo
          <input
            required
            name="team"
            type="text"
            placeholder="Ej. Equipo Raíz"
            className={inputClass}
          />
        </label>

        <label className="text-xs font-semibold text-ink-soft">
          Institución o universidad
          <input
            required
            name="institution"
            type="text"
            placeholder="Universidad"
            className={inputClass}
          />
        </label>

        <label className="text-xs font-semibold text-ink-soft">
          Persona responsable
          <input
            required
            name="lead"
            type="text"
            placeholder="Nombre y apellido"
            className={inputClass}
          />
        </label>

        <label className="text-xs font-semibold text-ink-soft sm:col-span-2">
          Correo de contacto
          <input
            required
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="nombre@correo.cl"
            className={inputClass}
          />
        </label>

        <div className="sm:col-span-2">
          <p className="text-xs font-semibold text-ink-soft">Integrantes</p>
          <div className="mt-1.5 space-y-2">
            {members.map((member, index) => (
              <div
                key={index}
                className="grid gap-2 sm:grid-cols-[1.3fr_1fr_0.8fr]"
              >
                <input
                  required
                  name="memberName"
                  type="text"
                  value={member.name}
                  onChange={(event) => {
                    const value = event.target.value;
                    setMembers((current) =>
                      current.map((item, i) =>
                        i === index ? { ...item, name: value } : item,
                      ),
                    );
                  }}
                  placeholder="Nombre"
                  aria-label={`Nombre del integrante ${index + 1}`}
                  className={baseInputClass}
                />
                <input
                  required
                  name="memberUniversity"
                  type="text"
                  value={member.university}
                  onChange={(event) => {
                    const value = event.target.value;
                    setMembers((current) =>
                      current.map((item, i) =>
                        i === index ? { ...item, university: value } : item,
                      ),
                    );
                  }}
                  placeholder="Universidad"
                  aria-label={`Universidad del integrante ${index + 1}`}
                  className={baseInputClass}
                />
                <input
                  required
                  name="memberCountry"
                  type="text"
                  value={member.country}
                  onChange={(event) => {
                    const value = event.target.value;
                    setMembers((current) =>
                      current.map((item, i) =>
                        i === index ? { ...item, country: value } : item,
                      ),
                    );
                  }}
                  placeholder="País"
                  aria-label={`País del integrante ${index + 1}`}
                  className={baseInputClass}
                />
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() =>
              setMembers((current) => [
                ...current,
                { name: "", university: "", country: "" },
              ])
            }
            disabled={members.length >= 5}
            className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-line/70 bg-white px-4 py-2 text-xs font-semibold text-forest transition-colors hover:bg-cream disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus className="size-3.5" />
            Agregar integrante ({members.length}/5)
          </button>
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-muted">
        Al registrar el equipo recibirás el desafío y las bases para la entrega del video.
      </p>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3.5 text-sm font-semibold text-paper transition-all duration-300 hover:-translate-y-0.5 hover:bg-moss"
      >
        Enviar registro <Send className="size-4" />
      </button>
    </form>
  );
}
