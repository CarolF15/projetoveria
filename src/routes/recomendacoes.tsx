import { createFileRoute } from "@tanstack/react-router";
import { Bot, Users } from "lucide-react";

import { Card, Container, NextStep, PageIntro, SectionHeading } from "@/components/site";
import photo from "@/assets/veria-recomendacoes-largo.jpg.asset.json";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/recomendacoes")({
  head: () =>
    seo(
      "Recomendações e Governança",
      "Trilhas de investigação para etapas automatizadas e humanas: auditoria de fornecedores de ATS, revisão manual às cegas, eliminação de proxies e padronização de critérios.",
    ),
  component: Recomendacoes,
});

const AI_TRACKS = [
  {
    title: "Perguntas para o fornecedor do ATS",
    items: [
      "Quais dados foram usados para treinar ou calibrar o modelo de triagem?",
      "Quais variáveis entram no ranqueamento e com que peso?",
      "O fornecedor realiza testes de impacto por grupo? Com que frequência e com quais resultados?",
      "É possível exportar o motivo de reprovação de cada candidatura?",
      "Como alterações no modelo são comunicadas e documentadas?",
    ],
  },
  {
    title: "Revisão manual às cegas de reprovados",
    items: [
      "Sortear uma amostra de candidaturas reprovadas pela IA, de todos os grupos.",
      "Ocultar nome, foto e outros dados que identifiquem gênero.",
      "Reavaliar com os critérios formais da vaga, por duas pessoas avaliadoras.",
      "Comparar a decisão humana com a decisão automatizada e registrar divergências.",
    ],
  },
  {
    title: "Revisão e eliminação de variáveis proxies",
    items: [
      "Listar as variáveis usadas e verificar a relação de cada uma com o desempenho no cargo.",
      "Identificar variáveis associadas a gênero: lacunas na carreira, atividades, cursos, linguagem.",
      "Remover ou neutralizar o que não tem justificativa ligada ao cargo.",
      "Repetir a auditoria após o ajuste e comparar as razões de impacto.",
    ],
  },
];

const HUMAN_TRACKS = [
  {
    title: "Padronização de critérios",
    items: [
      "Roteiro de entrevista estruturado, igual para todas as candidaturas.",
      "Escala de avaliação definida antes do início do processo.",
      "Painéis de entrevista com mais de uma pessoa avaliadora.",
    ],
  },
  {
    title: "Documentação de devolutivas",
    items: [
      "Registro do motivo de cada reprovação, vinculado a um critério da vaga.",
      "Devolutiva objetiva às pessoas candidatas.",
      "Revisão periódica dos registros pelo comitê responsável.",
    ],
  },
];

const FLOW = [
  { status: "Pendente", text: "O alerta foi gerado e aguarda uma pessoa responsável." },
  { status: "Em investigação", text: "A equipe apura as causas com as trilhas desta página." },
  { status: "Revisado com plano de ação", text: "Há conclusões registradas e ajustes definidos." },
];

function Track({ title, items, n }: { title: string; items: string[]; n: number }) {
  return (
    <Card className="h-full">
      <span className="font-semibold tabular-nums text-sm text-primary">Trilha {n}</span>
      <h3 className="mt-2 text-lg font-semibold leading-snug">{title}</h3>
      <ul className="mt-4 grid gap-2.5 text-sm leading-relaxed text-muted-foreground">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-lavender" />
            {item}
          </li>
        ))}
      </ul>
    </Card>
  );
}

function Recomendacoes() {
  return (
    <>
      <PageIntro
        n="05"
        eyebrow="Recomendações"
        title="Um alerta é o começo de uma investigação. Aqui está o roteiro."
        lead="Trilhas de ação para apurar causas, dialogar com fornecedores e registrar decisões, separadas por tipo de etapa."
        image={{ src: photo.url, alt: "Três profissionais de RH discutindo relatórios em uma mesa de reunião" }}
      />

      <Container className="mt-16">
        <div className="flex items-center gap-3">
          <Bot className="size-6 text-primary" />
          <SectionHeading title="Para a etapa automatizada" />
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {AI_TRACKS.map((t, i) => (
            <Track key={t.title} n={i + 1} title={t.title} items={t.items} />
          ))}
        </div>
      </Container>

      <Container className="mt-20">
        <div className="flex items-center gap-3">
          <Users className="size-6 text-primary" />
          <SectionHeading title="Para as etapas humanas" />
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {HUMAN_TRACKS.map((t, i) => (
            <Track key={t.title} n={i + 4} title={t.title} items={t.items} />
          ))}
        </div>
      </Container>

      <Container className="mt-20">
        <SectionHeading kicker="Governança" title="Todo alerta tem dono, status e registro.">
          No painel, o RH acompanha cada alerta por três estados. O objetivo é que nenhuma diferença
          observada fique sem resposta documentada.
        </SectionHeading>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {FLOW.map((f, i) => (
            <li key={f.status} className="rounded-lg bg-lilac p-6">
              <span className="font-semibold tabular-nums text-xs text-primary">0{i + 1}</span>
              <p className="mt-2 font-semibold">{f.status}</p>
              <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
            </li>
          ))}
        </ol>
      </Container>

      <NextStep to="/implantacao" label="Modelos de implantação e custos" />
    </>
  );
}
