import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  ChartNoAxesCombined,
  Database,
  Quote,
  Scale,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import heroAsset from "@/assets/veria-profissionais.jpg.asset.json";
import { Container, Eyebrow, btnPrimary, btnSecondary } from "@/components/site";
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

const FLOW = [
  { icon: Database, title: "Dados do Funil", text: "Resultados do processo" },
  { icon: ChartNoAxesCombined, title: "Análise de Disparidade", text: "Comparação entre grupos" },
  { icon: Bell, title: "Alertas Explicáveis", text: "Diferenças com a conta à mostra" },
  { icon: Users, title: "Decisão e Ação Humana", text: "Investigação responsável" },
];

const FEATURES = [
  {
    icon: ScanSearch,
    title: "Identificar diferenças",
    text: "Comparamos as taxas de avanço de mulheres e homens, etapa por etapa, com números e cálculos transparentes.",
  },
  {
    icon: Scale,
    title: "Entender onde a IA atua",
    text: "Destacamos as etapas automatizadas e os sinais que merecem atenção, sem confundir diferenças com prova de discriminação.",
  },
  {
    icon: Users,
    title: "Apoiar a revisão humana",
    text: "Transformamos os alertas em perguntas e recomendações para RH, governança e fornecedores de tecnologia.",
  },
];

const LIMITS = [
  "Não seleciona candidaturas.",
  "Não decide contratações.",
  "Não altera algoritmos de terceiros de forma autônoma.",
  "Não substitui o julgamento humano responsável.",
];

function Index() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-hero-wash lg:min-h-[565px]">
        <img
          src={heroAsset.url}
          alt="Duas profissionais de tecnologia analisando informações em um notebook"
          fetchPriority="high"
          width={1792}
          height={1008}
          className="absolute inset-0 -z-20 size-full object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-hero-wash/90 lg:hidden" />
        <div aria-hidden="true" className="hero-fade absolute inset-0 -z-10 hidden lg:block" />
        <Container className="pb-14 pt-14 lg:pt-16">
          <span className="inline-flex items-center gap-2 rounded border border-primary/20 bg-secondary px-2.5 py-1.5 text-[11px] font-bold text-primary">
            <Sparkles className="size-3" />
            IDEATHON LATAM HER 2026
          </span>
          <h1 className="mt-6 text-6xl font-extrabold leading-[1.1] sm:text-[66px]">VÉRIA</h1>
          <p className="mb-6 mt-2 text-[28px] font-semibold leading-snug text-primary">
            Inteligência Artificial
            <br />
            com Equidade
          </p>
          <p className="max-w-[430px] text-[21px] font-semibold leading-normal">{SLOGAN}</p>
          <p className="mb-6 mt-3.5 max-w-[440px] text-[15px] leading-[1.8] text-muted-foreground">
            Uma camada de auditoria independente para sistemas de recrutamento e ATS. Tornamos
            visíveis as diferenças de avanço entre grupos em processos seletivos apoiados por IA,
            para que pessoas possam investigar e agir com responsabilidade.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/demonstracao" className={btnPrimary}>
              Explorar Demonstração
              <ArrowRight className="size-4" />
            </Link>
            <Link to="/implantacao" className={btnSecondary}>
              Ver Modelos de Implantação e Custos
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <p className="mt-5 flex items-center gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck className="size-3.5" />A tecnologia analisa. Pessoas decidem.
          </p>
        </Container>
        <span className="absolute bottom-5 right-7 hidden bg-foreground/60 px-2 py-0.5 text-[10px] text-primary-foreground lg:block">
          Imagem ilustrativa gerada por IA
        </span>
      </section>

      <section className="border-b border-border bg-card">
        <Container className="flex flex-col gap-6 py-8 lg:min-h-[125px] lg:flex-row lg:items-center lg:justify-between">
          <p className="shrink-0 text-[13px] text-muted-foreground lg:max-w-[150px]">
            Da informação à <strong className="font-bold text-foreground">investigação responsável.</strong>
          </p>
          <ol className="grid flex-1 gap-5 sm:grid-cols-2 lg:flex lg:items-center lg:justify-between lg:gap-3">
            {FLOW.map((step, i) => (
              <li key={step.title} className="contents">
                <div className="flex items-center gap-3 text-[13px] font-bold">
                  <span className="grid size-10 shrink-0 place-items-center rounded-md bg-secondary text-primary">
                    <step.icon className="size-[19px]" />
                  </span>
                  <span>
                    {step.title}
                    <small className="block text-[11px] font-normal text-muted-foreground">{step.text}</small>
                  </span>
                </div>
                {i < FLOW.length - 1 ? (
                  <ArrowRight aria-hidden="true" className="hidden size-[18px] shrink-0 text-lavender lg:block" />
                ) : null}
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <Container className="py-14">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
          <div>
            <Eyebrow>Equidade que pode ser investigada</Eyebrow>
            <h2 className="mt-2 text-[1.7rem] font-bold leading-snug">
              Um olhar mais atento sobre cada oportunidade.
            </h2>
            <p className="mt-2 max-w-[620px] text-sm text-muted-foreground">
              A VÉRIA não escolhe quem deve ser contratado. Ela ajuda a fazer as perguntas certas.
            </p>
          </div>
          <Link to="/problema" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
            Entenda o problema
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-lg border border-border bg-card p-6">
              <span className="grid size-10 place-items-center rounded-md bg-secondary text-primary">
                <f.icon className="size-[19px]" />
              </span>
              <h3 className="mb-2 mt-4.5 text-base font-bold">{f.title}</h3>
              <p className="text-[13px] leading-relaxed text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </Container>

      <section className="bg-secondary py-11">
        <Container className="flex items-center gap-7">
          <Quote aria-hidden="true" className="hidden size-10 shrink-0 text-primary sm:block" />
          <div>
            <p className="max-w-[860px] text-xl font-semibold leading-relaxed sm:text-[22px]">
              “Se a inteligência artificial participa da decisão de quem merece uma oportunidade,
              precisamos ter meios de verificar se essa decisão é justa.”
            </p>
            <small className="mt-3 block text-[11px] uppercase text-primary">
              O princípio que move a VÉRIA
            </small>
          </div>
        </Container>
      </section>

      <Container className="pt-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="border-l-[3px] border-primary bg-secondary p-6">
            <h2 className="text-[17px] font-bold">O que a VÉRIA não faz</h2>
            <ul className="mt-3 grid gap-2 text-[13px] text-muted-foreground">
              {LIMITS.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
          <div>
            <Eyebrow>Explore</Eyebrow>
            <ul className="mt-2 grid gap-x-8 sm:grid-cols-2">
              {NAV.filter((item) => item.to !== "/").map((item) => (
                <li key={item.to} className="border-t border-border">
                  <Link to={item.to} className="group flex items-center justify-between gap-4 py-4">
                    <span>
                      <span className="block text-xs font-extrabold text-primary">{item.n}</span>
                      <span className="mt-1 block font-bold">{item.label}</span>
                      <span className="block text-[13px] text-muted-foreground">{item.summary}</span>
                    </span>
                    <ArrowRight className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </>
  );
}
