import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";

import { DISCLAIMER, NAV, SLOGAN } from "@/lib/nav";
import { cn } from "@/lib/utils";

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-colors hover:bg-primary-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
export const btnSecondary =
  "inline-flex items-center justify-center gap-2 rounded-full border border-navy/20 bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>{children}</div>;
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="var(--navy)" />
      <path
        d="M8 9.5 16 23l8-13.5"
        fill="none"
        stroke="var(--lavender)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M11.5 15.5h9" stroke="var(--primary-foreground)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Wordmark({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className={cn("size-8 shrink-0 rounded-lg", inverted && "ring-1 ring-lavender/40")} />
      <span className="font-display text-xl font-semibold tracking-wide">VÉRIA</span>
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link to="/" aria-label="VÉRIA — página inicial" onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>
        <nav aria-label="Seções" className="hidden items-center gap-0.5 xl:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "bg-secondary text-primary hover:text-primary" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card xl:hidden"
          aria-expanded={open}
          aria-controls="menu-movel"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>
      {open ? (
        <nav id="menu-movel" aria-label="Seções" className="border-t border-border bg-background xl:hidden">
          <Container className="grid gap-1 py-4 sm:grid-cols-2">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: true }}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-3 rounded-lg px-3 py-3 text-base font-medium"
                activeProps={{ className: "bg-secondary text-primary" }}
              >
                <span className="font-mono text-xs text-muted-foreground">{item.n}</span>
                {item.label}
              </Link>
            ))}
          </Container>
        </nav>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-navy text-navy-foreground">
      <Container className="grid gap-12 py-14 lg:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Wordmark inverted />
          <p className="mt-2 text-sm text-lavender">Inteligência Artificial com Equidade</p>
          <p className="mt-6 max-w-sm font-display text-xl leading-snug">“{SLOGAN}”</p>
        </div>
        <nav aria-label="Rodapé">
          <h2 className="font-mono text-xs uppercase tracking-widest text-lavender">Seções</h2>
          <ul className="mt-4 grid gap-2.5 text-sm">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="inline-flex gap-3 hover:text-lavender">
                  <span className="font-mono text-xs text-lavender/70">{item.n}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-sm leading-relaxed text-navy-foreground/80">
          <h2 className="font-mono text-xs uppercase tracking-widest text-lavender">Limites éticos</h2>
          <p className="mt-4">
            A VÉRIA não seleciona candidaturas, não decide contratações, não altera algoritmos de
            terceiros de forma autônoma e não substitui o julgamento humano responsável.
          </p>
          <p className="mt-4">
            As análises são processadas localmente no navegador, sem envio de dados a servidores
            externos, em linha com a LGPD e o GDPR.
          </p>
        </div>
      </Container>
      <div className="border-t border-navy-foreground/15">
        <Container className="py-5 text-xs text-navy-foreground/60">
          © 2026 VÉRIA — Inteligência Artificial com Equidade. Valores e dados apresentados são
          demonstrativos.
        </Container>
      </div>
    </footer>
  );
}

export function PageIntro({
  n,
  eyebrow,
  title,
  lead,
}: {
  n: string;
  eyebrow: string;
  title: string;
  lead: string;
}) {
  return (
    <section className="border-b border-border bg-lilac/60">
      <Container className="py-14 sm:py-20">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">
          {n} — {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-medium leading-[1.1] tracking-tight text-balance sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{lead}</p>
      </Container>
    </section>
  );
}

export function SectionHeading({
  kicker,
  title,
  children,
}: {
  kicker?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="max-w-2xl">
      {kicker ? (
        <p className="font-mono text-xs uppercase tracking-widest text-primary">{kicker}</p>
      ) : null}
      <h2 className="mt-2 font-display text-3xl font-medium leading-tight tracking-tight text-balance">
        {title}
      </h2>
      {children ? <p className="mt-3 leading-relaxed text-muted-foreground">{children}</p> : null}
    </div>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-2xl border border-border bg-card p-6 shadow-soft", className)}>
      {children}
    </div>
  );
}

export function Disclaimer({ className }: { className?: string }) {
  return (
    <p
      role="note"
      className={cn(
        "rounded-xl border border-lavender bg-lilac px-4 py-3 text-sm leading-snug text-foreground",
        className,
      )}
    >
      <strong className="font-semibold">Aviso: </strong>
      {DISCLAIMER}
    </p>
  );
}

export function NextStep({ to, label }: { to: (typeof NAV)[number]["to"]; label: string }) {
  return (
    <Container className="mt-20">
      <Link
        to={to}
        className="group flex items-center justify-between gap-6 rounded-2xl bg-navy px-7 py-7 text-navy-foreground transition-colors hover:bg-primary-strong"
      >
        <span>
          <span className="block font-mono text-xs uppercase tracking-widest text-lavender">
            Continuar
          </span>
          <span className="mt-1 block font-display text-2xl">{label}</span>
        </span>
        <ArrowRight className="size-6 shrink-0 transition-transform group-hover:translate-x-1" />
      </Link>
    </Container>
  );
}
