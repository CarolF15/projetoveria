import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Card, Container, PageIntro, SectionHeading, btnPrimary, btnSecondary } from "@/components/site";
import photo from "@/assets/veria-impacto-largo.jpg.asset.json";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/impacto")({
  head: () =>
    seo(
      "Impacto e Próximos Passos",
      "Dimensões social e corporativa da auditoria algorítmica, métricas de sucesso e roadmap de evolução da VÉRIA.",
    ),
  component: Impacto,
});

const METRICS = [
  { name: "Razão de impacto por etapa", target: "Igual ou acima de 0,80 em todas as etapas" },
  { name: "Alertas com plano de ação", target: "Proporção de alertas revisados e documentados" },
  { name: "Tempo de resposta", target: "Dias entre o alerta e o início da investigação" },
  { name: "Cobertura da auditoria", target: "Processos seletivos auditados por ano" },
];

const ROADMAP = [
  { title: "Arquivos Excel (.xlsx)", text: "Importação direta de planilhas, além do CSV." },
  { title: "Conexões via API", text: "Integração direta com os ATS líderes de mercado." },
  { title: "Cruzamento interseccional", text: "Análises combinadas de gênero e raça." },
  { title: "Certificação de equidade algorítmica", text: "Reconhecimento para processos auditados de forma contínua." },
];

function Impacto() {
  return (
    <>
      <PageIntro
        n="07"
        eyebrow="Impacto"
        title="Processos mais justos para as pessoas e mais seguros para a empresa."
        lead="O resultado da auditoria aparece em duas frentes: nas oportunidades que se abrem e na solidez da governança de quem contrata."
        image={{ src: photo.url, alt: "Quatro profissionais de tecnologia de diferentes idades sorrindo em um escritório" }}
      />

      <Container className="mt-16 grid gap-5 md:grid-cols-2">
        <Card className="p-8">
          <p className="text-[11px] font-extrabold uppercase tracking-wide text-primary">Dimensão social</p>
          <h2 className="mt-3 font-bold text-2xl leading-snug">
            Abertura real de oportunidades em tecnologia e liderança.
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Quando os critérios automatizados são revisados, talentos que antes ficavam pelo caminho
            passam a ser avaliados pelo que sabem fazer.
          </p>
        </Card>
        <Card className="p-8">
          <p className="text-[11px] font-extrabold uppercase tracking-wide text-primary">Dimensão corporativa</p>
          <h2 className="mt-3 font-bold text-2xl leading-snug">
            Segurança jurídica, conformidade e marca empregadora mais forte.
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            A empresa passa a ter evidências do cuidado com seus processos seletivos e fortalece o
            employer branding junto a quem se candidata.
          </p>
        </Card>
      </Container>

      <Container className="mt-20">
        <SectionHeading kicker="Métricas de sucesso" title="O que acompanhar depois da primeira auditoria." />
        <dl className="mt-8 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
          {METRICS.map((m) => (
            <div key={m.name} className="bg-card p-6">
              <dt className="font-semibold">{m.name}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{m.target}</dd>
            </div>
          ))}
        </dl>
      </Container>

      <Container className="mt-20">
        <SectionHeading kicker="Roadmap" title="Evolução futura da plataforma." />
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ROADMAP.map((r, i) => (
            <li key={r.title} className="rounded-lg bg-lilac p-6">
              <span className="font-semibold tabular-nums text-xs text-primary">0{i + 1}</span>
              <h3 className="mt-2 font-semibold leading-snug">{r.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{r.text}</p>
            </li>
          ))}
        </ol>
      </Container>

      <Container className="mt-20">
        <div className="border-l-[3px] border-primary bg-secondary p-8 sm:p-10">
          <h2 className="max-w-2xl font-bold text-3xl leading-tight text-balance sm:text-4xl">
            O próximo passo é olhar para o seu próprio funil.
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Comece pela demonstração e, quando fizer sentido, avalie um piloto com um processo
            seletivo estratégico.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/demonstracao" className={btnPrimary}>
              Explorar Demonstração
              <ArrowRight className="size-4" />
            </Link>
            <Link to="/implantacao" className={btnSecondary}>
              Ver Modelos de Implantação e Custos
            </Link>
          </div>
        </div>
      </Container>
    </>
  );
}
