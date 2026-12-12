import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Bot, FileSpreadsheet, LayoutDashboard, MonitorCheck, ServerOff, Users } from "lucide-react";

import { Card, Container, NextStep, PageIntro, SectionHeading } from "@/components/site";
import photo from "@/assets/veria-como-funciona-largo.jpg.asset.json";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/como-funciona")({
  head: () =>
    seo(
      "Como Funciona: metodologia e critérios de auditoria",
      "Mapeamento de etapas automatizadas e humanas, taxa de avanço, comparação em pontos percentuais, razão de impacto (regra dos 4/5) e processamento 100% no navegador.",
    ),
  component: ComoFunciona,
});

const METHOD = [
  {
    n: "1",
    title: "Taxa de avanço por etapa",
    formula: "aprovados na etapa ÷ candidaturas que entraram na etapa",
    example: "250 ÷ 500 = 50%",
    text: "Calculada separadamente para cada grupo, em cada etapa do funil.",
  },
  {
    n: "2",
    title: "Comparação em pontos percentuais",
    formula: "maior taxa − menor taxa",
    example: "70% − 50% = 20 p.p.",
    text: "Mostra o tamanho da diferença entre grupos de forma direta, por exemplo mulheres e homens.",
  },
  {
    n: "3",
    title: "Razão de impacto",
    formula: "taxa do grupo de menor avanço ÷ taxa do grupo de maior avanço",
    example: "50% ÷ 70% = 0,71",
    text: "Regra dos 4/5 (80% Rule) da EEOC. Razão abaixo de 0,80 gera alerta prioritário de investigação.",
  },
];

function ComoFunciona() {
  return (
    <>
      <PageIntro
        n="03"
        eyebrow="Como Funciona"
        title="Critérios simples, auditáveis e explicáveis a qualquer pessoa do RH."
        lead="A metodologia da VÉRIA usa indicadores reconhecidos e mostra a conta por trás de cada número. Nada de caixa-preta para auditar uma caixa-preta."
        image={{ src: photo.url, alt: "Duas analistas observando gráficos comparativos em um notebook" }}
      />

      <Container className="mt-16">
        <SectionHeading kicker="Mapeamento" title="Primeiro, separar o que é automatizado do que é humano.">
          Cada etapa do funil é classificada. Assim, um alerta já aponta para quem deve investigar:
          o fornecedor do sistema ou a equipe de avaliação.
        </SectionHeading>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <Card className="bg-lilac">
            <Bot className="size-6 text-primary" />
            <h3 className="mt-4 text-lg font-semibold">Etapas conduzidas por IA ou automação</h3>
            <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
              <li>Triagem de currículos</li>
              <li>Ranqueamento de candidaturas</li>
              <li>Testes e avaliações automatizadas</li>
            </ul>
          </Card>
          <Card>
            <Users className="size-6 text-primary" />
            <h3 className="mt-4 text-lg font-semibold">Etapas humanas</h3>
            <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
              <li>Entrevistas</li>
              <li>Dinâmicas de grupo</li>
              <li>Decisão final de contratação</li>
            </ul>
          </Card>
        </div>
      </Container>

      <Container className="mt-20">
        <SectionHeading kicker="Metodologia de cálculo" title="Três medidas, sempre com a conta à mostra." />
        <ol className="mt-8 grid gap-5 lg:grid-cols-3">
          {METHOD.map((m) => (
            <li key={m.n}>
              <Card className="h-full">
                <span className="font-semibold tabular-nums text-sm text-primary">0{m.n}</span>
                <h3 className="mt-2 text-lg font-semibold">{m.title}</h3>
                <p className="mt-4 rounded-lg bg-secondary px-3 py-2.5 font-semibold tabular-nums text-sm leading-relaxed">
                  {m.formula}
                </p>
                <p className="mt-3 font-semibold tabular-nums text-sm text-primary">Exemplo: {m.example}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.text}</p>
              </Card>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          A referência de 0,80 é um ponto de atenção, não um veredito. Amostras pequenas, requisitos
          legítimos do cargo e outros fatores podem explicar uma diferença. É por isso que todo
          alerta termina em investigação humana.
        </p>
      </Container>

      <Container className="mt-20">
        <SectionHeading kicker="Arquitetura de privacidade" title="Os dados não saem do seu navegador.">
          O processamento é 100% no cliente. A análise acontece no dispositivo de quem abre o painel,
          sem tráfego de dados pessoais sensíveis para bancos de dados ou nuvens externas.
        </SectionHeading>
        <div className="mt-8 grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
          <Card>
            <FileSpreadsheet className="size-6 text-primary" />
            <h3 className="mt-3 font-semibold">Arquivo CSV</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Contagens agregadas por etapa e grupo, exportadas do ATS.
            </p>
          </Card>
          <ArrowRight aria-hidden="true" className="hidden size-5 self-center text-primary md:block" />
          <Card className="border-primary bg-lilac">
            <MonitorCheck className="size-6 text-primary" />
            <h3 className="mt-3 font-semibold">Cálculo no navegador</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Validação, taxas e razões de impacto calculadas localmente.
            </p>
          </Card>
          <ArrowRight aria-hidden="true" className="hidden size-5 self-center text-primary md:block" />
          <Card>
            <LayoutDashboard className="size-6 text-primary" />
            <h3 className="mt-3 font-semibold">Painel e alertas</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Resultados exibidos na tela de quem fez a análise.
            </p>
          </Card>
        </div>
        <p className="mt-5 flex items-center gap-2 text-sm font-medium">
          <ServerOff className="size-4 text-primary" />
          Sem servidor de análise, sem banco de dados de candidaturas, em linha com LGPD e GDPR.
        </p>
      </Container>

      <NextStep to="/demonstracao" label="Ver a metodologia em ação" />
    </>
  );
}
