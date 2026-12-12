import { Link } from "@tanstack/react-router";
import { ArrowRight, Info, Menu, ShieldCheck, X } from "lucide-react";
import { useState, type ReactNode } from "react";

import { DISCLAIMER, NAV } from "@/lib/nav";
import { cn } from "@/lib/utils";

export const btnPrimary =
  "inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-5 text-[13px] font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
export const btnSecondary =
  "inline-flex h-11 items-center justify-center gap-2 rounded-md border border-input bg-card px-5 text-[13px] font-semibold text-foreground shadow-xs transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-5 sm:px-10", className)}>{children}</div>;
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 40" fill="none" className={cn("text-primary", className)} aria-hidden="true">
      <path d="M3 7L15 31L21 19L15 7H3Z" fill="currentColor" opacity=".5" />
      <path d="M20 7L26 19L32 7H20Z" fill="currentColor" />
      <path d="M15 31L20 21L26 33L21 40L15 31Z" fill="currentColor" />
    </svg>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wide text-primary">
      <span aria-hidden="true" className="h-0.5 w-5 bg-primary" />
      {children}
    </p>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="relative z-20 border-b border-border bg-card">
      <div className="mx-auto flex h-20 max-w-[1360px] items-center justify-between gap-6 px-5 sm:px-11">
        <Link
          to="/"
          aria-label="VÉRIA, início"
          onClick={() => setOpen(false)}
          className="flex shrink-0 items-center gap-2.5"
        >
          <LogoMark className="h-10 w-9" />
          <span className="text-[26px] font-extrabold leading-tight">
            VÉRIA
            <span className="mt-0.5 block text-[8px] font-semibold tracking-wide text-muted-foreground">
              INTELIGÊNCIA ARTIFICIAL COM EQUIDADE
            </span>
          </span>
        </Link>
        <nav aria-label="Navegação principal" className="hidden h-full items-center gap-6 xl:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              className="relative flex h-full items-center whitespace-nowrap text-[13px] font-semibold text-muted-foreground transition-colors hover:text-primary"
              activeProps={{
                className:
                  "text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-primary",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-md hover:bg-accent xl:hidden"
          aria-expanded={open}
          aria-controls="menu-movel"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open ? (
        <nav
          id="menu-movel"
          aria-label="Navegação principal"
          className="grid gap-1 border-t border-border px-5 pb-5 pt-3 sm:grid-cols-2 sm:px-11 xl:hidden"
        >
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-3 text-sm font-semibold text-muted-foreground"
              activeProps={{ className: "bg-secondary text-primary" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border bg-card">
      <Container className="flex flex-wrap items-center justify-between gap-5 pb-6 pt-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <LogoMark className="w-6" />
          <strong className="text-xl font-extrabold">VÉRIA</strong>
          <span className="ml-1.5 border-l border-border pl-4 text-xs text-muted-foreground">
            Tecnologia a serviço de oportunidades mais justas.
          </span>
        </div>
        <span className="text-[11px] text-muted-foreground">
          Ideathon WoHackers &amp; DevConverge LATAM HER 2026
        </span>
      </Container>
      <Container>
        <nav aria-label="Rodapé" className="border-t border-border py-5">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-muted-foreground">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-primary">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-3xl text-[11px] leading-relaxed text-muted-foreground">
            A VÉRIA não seleciona candidaturas, não decide contratações, não altera algoritmos de
            terceiros de forma autônoma e não substitui o julgamento humano responsável. As análises
            são processadas localmente no navegador, sem envio de dados a servidores externos, em
            linha com a LGPD e o GDPR.
          </p>
        </nav>
        <div className="flex flex-wrap justify-between gap-3 border-t border-border pb-5 pt-4 text-[11px] text-muted-foreground">
          <span>© 2026 VÉRIA · Valores e dados demonstrativos</span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="size-3.5" />
            Análise responsável. Decisão humana.
          </span>
        </div>
      </Container>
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
    <Container className="pb-2 pt-11">
      <Eyebrow>
        {n} · {eyebrow}
      </Eyebrow>
      <h1 className="mt-3 max-w-4xl text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl">
        {title}
      </h1>
      <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">{lead}</p>
    </Container>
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
      {kicker ? <Eyebrow>{kicker}</Eyebrow> : null}
      <h2 className="mt-2 text-[1.6rem] font-bold leading-snug tracking-tight text-balance">{title}</h2>
      {children ? (
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{children}</p>
      ) : null}
    </div>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rounded-lg border border-border bg-card p-6", className)}>{children}</div>;
}

export function Disclaimer({ className }: { className?: string }) {
  return (
    <p
      role="note"
      className={cn(
        "flex items-start gap-2.5 rounded-md border border-accent bg-secondary px-4 py-3 text-[13px] leading-snug text-primary",
        className,
      )}
    >
      <Info className="mt-0.5 size-4 shrink-0" />
      <span>{DISCLAIMER}</span>
    </p>
  );
}

export function NextStep({ to, label }: { to: (typeof NAV)[number]["to"]; label: string }) {
  return (
    <Container className="mt-14">
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-[13px] text-muted-foreground">
        <span>Continue explorando</span>
        <Link to={to} className="group inline-flex items-center gap-2 text-sm font-semibold text-primary">
          {label}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </Container>
  );
}
