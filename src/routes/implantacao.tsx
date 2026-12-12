import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { Card, Container, NextStep, PageIntro, SectionHeading } from "@/components/site";
import photo from "@/assets/veria-implantacao-largo.jpg.asset.json";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/implantacao")({
  head: () =>
    seo(
      "Implantação e Custos",
      "Planos Piloto, Pro e Enterprise, cronograma de implantação em três semanas, custos de setup e análise de retorno sobre o investimento.",
    ),
  component: Implantacao,
});

const PLANS = [
  {
    name: "Piloto / Auditoria Pontual",
    price: "R$ 4.500 a R$ 7.500",
    billing: "Pagamento único",
    featured: false,
    features: [
      "Diagnóstico de 1 processo seletivo estratégico",
      "Indicado para trainees ou cargos de liderança tech",
      "Relatório técnico",
      "Recomendações de ajuste",
    ],
  },
  {
    name: "Plano Pro",
    price: "R$ 2.400 a R$ 3.800",
    billing: "por mês · assinatura recorrente",
    featured: true,
    features: [
      "Até 15 processos auditados por ano",
      "Painel web ilimitado",
      "Suporte a importação de CSV",
      "Relatórios trimestrais de evolução",
    ],
  },
  {
    name: "Plano Enterprise",
    price: "A partir de R$ 6.500",
    billing: "por mês · sob consulta",
    featured: false,
    features: [
      "Auditorias ilimitadas",
      "Treinamento de equipes de RH",
      "Comitê de governança de IA",
      "Apoio em auditorias externas",
    ],
  },
];

const WEEKS = [
  {
    title: "Setup Zero-IT",
    text: "Exportação de relatórios padrão do ATS existente, sem integração de TI complexa, e validação dos dados de gênero e etapas.",
  },
  {
    title: "Diagnóstico",
    text: "Execução das auditorias locais, cálculo das razões de impacto e identificação dos funis críticos.",
  },
  {
    title: "Governança e Plano de Ação",
    text: "Apresentação dos achados à diretoria ou comitê e alinhamento de ajustes com fornecedores de ATS.",
  },
];

const ROI = [
  {
    title: "Mitigação de passivos e riscos regulatórios",
    text: "Evidências documentadas de diligência frente à LGPD e ao Marco Legal da IA, e menor exposição a passivos trabalhistas.",
  },
  {
    title: "Menor custo de turnover",
    text: "Processos mais consistentes tendem a gerar contratações mais aderentes e menos reposições.",
  },
  {
    title: "Acesso a talentos antes filtrados",
    text: "Profissionais de alta qualificação que eram descartados indevidamente voltam a ser considerados.",
  },
];

function Implantacao() {
  return (
    <>
      <PageIntro
        n="06"
        eyebrow="Implantação e Custos"
        title="Do primeiro relatório ao plano de ação em três semanas."
        lead="A VÉRIA trabalha com os relatórios que o seu ATS já exporta. Isso mantém a implantação curta e o custo de infraestrutura próximo de zero."
        image={{ src: photo.url, alt: "Gestora apresentando um cronograma em três etapas a uma colega" }}
      />

      <Container className="mt-16">
        <SectionHeading kicker="Níveis de adoção" title="Três formas de começar.">
          Valores estimados, para referência de orçamento.
        </SectionHeading>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={cn(
                "scroll-reveal flex flex-col rounded-lg border p-7 shadow-soft transition-[transform,border-color,box-shadow] duration-300 motion-safe:hover:-translate-y-1 hover:border-lavender hover:shadow-lift",
                p.featured ? "border-lavender border-l-4 border-l-primary bg-secondary" : "border-border bg-card",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                {p.featured ? (
                  <span className="rounded-md bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
                    Recorrente
                  </span>
                ) : null}
              </div>
              <p className="mt-5 font-bold tabular-nums text-2xl tracking-tight">{p.price}</p>
              <p className={cn("mt-1 text-sm", p.featured ? "text-primary" : "text-muted-foreground")}>
                {p.billing}
              </p>
              <ul className="mt-6 grid gap-3 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <Check className={cn("mt-0.5 size-4 shrink-0", p.featured ? "text-primary" : "text-primary")} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>

      <Container className="mt-20">
        <SectionHeading kicker="Cronograma" title="Time-to-value em 3 semanas." />
        <ol className="mt-8 grid gap-5 md:grid-cols-3">
          {WEEKS.map((w, i) => (
            <li key={w.title} className="relative border-t-2 border-primary pt-5">
              <span className="text-[11px] font-extrabold uppercase tracking-wide text-primary">
                Semana {i + 1}
              </span>
              <h3 className="mt-2 text-lg font-semibold">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.text}</p>
            </li>
          ))}
        </ol>
      </Container>

      <Container className="mt-20">
        <SectionHeading kicker="Setup" title="Custo de implantação técnica." />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <Card className="bg-lilac">
            <p className="text-sm font-medium text-muted-foreground">Infraestrutura</p>
            <p className="mt-2 font-bold tabular-nums text-2xl">R$ 0 a R$ 150 / mês</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Quase nulo: como a análise roda no navegador, basta hospedagem estática segura.
            </p>
          </Card>
          <Card className="bg-lilac">
            <p className="text-sm font-medium text-muted-foreground">Treinamento da equipe de RH</p>
            <p className="mt-2 font-bold tabular-nums text-2xl">R$ 2.500 a R$ 4.000</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Valor pontual estimado para 8 horas de capacitação em letramento de dados e
              governança ética.
            </p>
          </Card>
        </div>
      </Container>

      <Container className="mt-20">
        <SectionHeading kicker="Retorno sobre o investimento" title="Onde o investimento se paga." />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {ROI.map((r) => (
            <Card key={r.title}>
              <h3 className="font-semibold leading-snug">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
            </Card>
          ))}
        </div>
      </Container>

      <NextStep to="/impacto" label="Impacto esperado e próximos passos" />
    </>
  );
}
