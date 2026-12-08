import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  tone?: "light" | "dark";
  compact?: boolean;
};

export function Logo({ tone = "light", compact = false }: LogoProps) {
  const main = tone === "dark" ? "text-paper" : "text-ink";
  const sub = tone === "dark" ? "text-paper/50" : "text-muted";

  return (
    <Link href="/" className="group inline-flex items-center gap-2.5" aria-label="América Sustentable, ir al inicio">
      <Image
        src="/brand/cas-logo.png"
        alt=""
        width={272}
        height={267}
        priority
        className="size-11 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105"
      />
      <span className="flex flex-col">
        <span className={`font-display text-[1.18rem] leading-none font-semibold tracking-tight ${main}`}>
          América Sustentable
        </span>
        {!compact && (
          <span className={`mt-1 text-[0.56rem] leading-none font-semibold tracking-[0.26em] uppercase ${sub}`}>
            Red académica latinoamericana
          </span>
        )}
      </span>
    </Link>
  );
}
