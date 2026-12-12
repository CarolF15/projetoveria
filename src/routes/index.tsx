import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Lock, Scale, TriangleAlert, UserCheck } from "lucide-react";

import { Card, Container, SectionHeading, btnPrimary, btnSecondary } from "@/components/site";
import {
  DEMO_DATASET,
  analyzeDataset,
  formatInt,
  formatPercent,
  formatPp,
  formatRatio,
} from "@/lib/audit";
import { NAV, SLOGAN } from "@/lib/nav";

const DESCRIPTION =
  "Camada de auditoria independente para sistemas de recrutamento e ATS: taxas de avanço por etapa, razão de impacto e alertas explicáveis, com decisão sempre humana.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VÉRIA — Inteligência Artificial com Equidade" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "VÉRIA — Inteligência Artificial com Equidade" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const CYCLE = [
  {
    title: "Dados do Funil",
    text: "Relatórios padrão exportados do ATS, com contagens por etapa e por grupo.",
  },
  {
    title: "Análise de Disparidade",
    text: "Taxa de avanço, diferença em pontos percentuais e razão de impacto.",
  },
  {
    title: "Alertas Explicáveis",
    text: "Cada alerta mostra os números que o geraram, em linguagem clara.",
  },
  {
    title: "Decisão e Ação Humana",
    text: "O RH investiga, registra o status e define o plano de ação.",
  },
];

const LIMITS = [
  "Não seleciona candidaturas.",
  "Não decide contratações.",
  "Não altera algoritmos de terceiros de forma autônoma.",
  "Não substitui o julgamento humano responsável.",
];

function Index() {
  const first = analyzeDataset(DEMO_DATASET)[0];

  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 size-[34rem] rounded-full bg-lavender/30 blur-3xl"
        />
        <Container className="relative grid items-center gap-14 py-16 sm:py-24 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
              Auditoria e governança algorítmica para RH
            </p>
            <h1 className="mt-5 font-display text-5xl font-medium leading-[1.05] tracking-tight text-balance sm:text-6xl">
              Uma camada independente de auditoria para o recrutamento com IA.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              A VÉRIA acompanha o funil dos seus processos seletivos, etapa por etapa, e mostra onde
              sistemas de triagem e ATS produzem diferenças de avanço entre grupos — para que
              pessoas responsáveis investiguem e decidam.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/demonstracao" className={btnPrimary}>
                Explorar Demonstração
                <ArrowRight className="size-4" />
              </Link>
              <Link to="/implantacao" className={btnSecondary}>
                Ver Modelos de Implantação e Custos
              </Link>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Lock className="size-4 text-primary" /> Processamento 100% local
              </li>
              <li className="flex items-center gap-2">
                <Scale className="size-4 text-primary" /> Em linha com LGPD e GDPR
              </li>
              <li className="flex items-center gap-2">
                <UserCheck className="size-4 text-primary" /> Decisão sempre humana
              </li>
            </ul>
          </div>

          {first ? (
            <Card className="relative p-7">
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {DEMO_DATASET.process}
                </p>
                <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-muted-foreground">
                  Dados demonstrativos
                </span>
              </div>
              <h2 className="mt-3 text-lg font-semibold">
                {first.from} → {first.name}
              </h2>
              <div className="mt-6 grid gap-4">
                {first.groups.map((g, i) => (
                  <div key={g.group}>
                    <div className="flex items-baseline justify-between text-sm">
                      <span className="font-medium">{g.group}</span>
                      <span className="font-mono">
                        <span className="text-muted-foreground">
                          {formatInt(g.approved)} de {formatInt(g.entered)} ·{" "}
                        </span>
                        {formatPercent(g.rate)}
                      </span>
                    </div>
                    <div className="mt-2 h-3.5 overflow-hidden rounded-full bg-secondary">
                      <div
                        className={i === 0 ? "h-full rounded-full bg-primary" : "h-full rounded-full bg-navy"}
                        style={{ width: `${g.rate * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-border pt-5">
                <div>
                  <dt className="text-xs text-muted-foreground">Diferença</dt>
                  <dd className="mt-1 font-mono text-2xl font-medium">{formatPp(first.gapPp)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Razão de impacto</dt>
                  <dd className="mt-1 font-mono text-2xl font-medium">{formatRatio(first.ratio)}</dd>
                </div>
              </dl>
              <p className="mt-5 flex items-start gap-2 rounded-xl bg-attention-soft px-3.5 py-3 text-sm text-attention">
                <TriangleAlert className="mt-0.5 size-4 shrink-0" />
                Abaixo da referência de 0,80: a etapa de IA merece investigação humana.
              </p>
            </Card>
          ) : null}
        </Container>
      </section>

      <Container className="mt-20">
        <SectionHeading kicker="Ciclo de valor" title="Do dado do funil à decisão humana, em quatro passos.">
          A VÉRIA não entra no lugar do seu sistema de recrutamento. Ela observa os resultados dele
          e devolve evidências para quem responde pelo processo.
        </SectionHeading>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CYCLE.map((step, i) => (
            <li key={step.title} className="relative rounded-2xl border border-border bg-card p-6">
              <span className="font-mono text-sm text-primary">0{i + 1}</span>
              <h3 className="mt-3 text-lg font-semibold leading-snug">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              {i < CYCLE.length - 1 ? (
                <ArrowRight
                  aria-hidden="true"
                  className="absolute -right-4 top-1/2 z-10 hidden size-7 -translate-y-1/2 rounded-full border border-border bg-background p-1.5 text-primary lg:block"
                />
              ) : null}
            </li>
          ))}
        </ol>
      </Container>

      <section className="mt-20 bg-navy text-navy-foreground">
        <Container className="grid gap-10 py-16 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <blockquote className="font-display text-3xl leading-tight text-balance sm:text-4xl">
            “{SLOGAN}”
          </blockquote>
          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-lavender">
              O que a VÉRIA não faz
            </h2>
            <ul className="mt-4 grid gap-2.5 text-navy-foreground/85">
              {LIMITS.map((l) => (
                <li key={l} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-lavender" />
                  {l}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <Container className="mt-20">
        <SectionHeading kicker="Explore" title="Conheça a plataforma por seção." />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {NAV.filter((item) => item.to !== "/").map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary"
              >
                <span className="font-mono text-xs text-muted-foreground">{item.n}</span>
                <span className="mt-2 text-lg font-semibold">{item.label}</span>
                <span className="mt-1 text-sm text-muted-foreground">{item.summary}</span>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  Abrir
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
