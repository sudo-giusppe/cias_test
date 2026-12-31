import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Registro de equipos · Rally Sustentable 2027",
  robots: { index: false, follow: true },
};

export default function LegacyRegistroEquiposPage() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/rally/registro" />
      <script
        dangerouslySetInnerHTML={{
          __html: "window.location.replace('/rally/registro/');",
        }}
      />
      <main className="mx-auto flex min-h-[60vh] w-full max-w-2xl flex-col items-start justify-center gap-4 px-5 py-20 lg:px-8">
        <p className="text-sm leading-[1.7] text-ink-soft">
          El registro de equipos del Rally Sustentable 2027 ahora está dentro de la página del
          Rally.
        </p>
        <Link
          href="/rally/registro"
          className="inline-flex items-center justify-center rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-moss"
        >
          Ir al registro del Rally
        </Link>
      </main>
    </>
  );
}
