import { createFileRoute } from "@tanstack/react-router";
import { Database, Layers, Waypoints } from "lucide-react";

import { Card, Container, NextStep, PageIntro, SectionHeading } from "@/components/site";
import photo from "@/assets/veria-problema-largo.jpg.asset.json";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/problema")({
  head: () =>
    seo(
      "O Problema: por que auditar a IA no RH",
      "Como a triagem automatizada pode perpetuar assimetrias históricas por dados passados e proxies indiretos, e por que a responsabilidade permanece com a empresa contratante.",
    ),
  component: Problema,
});

const MECHANISMS = [
  {
    icon: Database,
    title: "Dados históricos",
    text: "Modelos aprendem com contratações passadas. Se o histórico reflete um perfil predominante, o sistema tende a reconhecer esse perfil como sinal de adequação e a repeti-lo.",
  },
  {
    icon: Waypoints,
    title: "Proxies indiretos",
    text: "Mesmo sem usar gênero como variável, um sistema pode chegar a ele por caminhos indiretos, quando outras informações do currículo estão associadas a um grupo.",
  },
  {
    icon: Layers,
    title: "Escala e opacidade",
    text: "Um critério aplicado a milhares de candidaturas produz efeitos que ninguém vê caso a caso. Sem medir o funil por etapa, a diferença passa despercebida.",
  },
];

const PROXIES = [
  { name: "Cursos e instituições", text: "Formações com composição histórica desigual." },
  { name: "Atividades e interesses", text: "Esportes, associações e voluntariado citados no currículo." },
  { name: "Lacunas na carreira", text: "Pausas associadas a cuidado e licenças." },
  { name: "Linguagem do currículo", text: "Vocabulário e estilo de descrição de resultados." },
];

function Problema() {
  return (
    <>
      <PageIntro
        n="02"
        eyebrow="O Problema"
        title="Sistemas de triagem aprendem com o passado. E o passado nem sempre foi equitativo."
        lead="A automação trouxe velocidade e consistência ao recrutamento. Ela também pode carregar, sem intenção de ninguém, assimetrias que já existiam nos dados. Auditar é a forma de saber."
        image={{ src: photo.url, alt: "Recrutadora analisando currículos impressos ao lado de um monitor" }}
      />

      <Container className="mt-16">
        <SectionHeading kicker="Como acontece" title="Três mecanismos que merecem acompanhamento." />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {MECHANISMS.map((m) => (
            <Card key={m.title}>
              <m.icon className="size-6 text-primary" />
              <h3 className="mt-4 text-lg font-semibold">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.text}</p>
            </Card>
          ))}
        </div>
      </Container>

      <Container className="mt-20 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
        <SectionHeading kicker="Proxies" title="Variáveis que parecem neutras e nem sempre são.">
          Proxies são informações que, sozinhas, não dizem nada sobre gênero, mas que na prática
          acompanham um grupo. Um ranqueamento pode penalizá-las sem que isso tenha relação com o
          desempenho no cargo.
        </SectionHeading>
        <ul className="grid gap-3 sm:grid-cols-2">
          {PROXIES.map((p) => (
            <li key={p.name} className="rounded-lg bg-lilac p-5">
              <p className="font-semibold">{p.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">{p.text}</p>
            </li>
          ))}
        </ul>
      </Container>

      <Container className="mt-20">
        <div className="border-l-[3px] border-primary bg-secondary p-8 sm:p-10">
          <p className="text-[11px] font-extrabold uppercase tracking-wide text-primary">Responsabilidade</p>
          <h2 className="mt-3 max-w-3xl text-[clamp(1.3rem,7.5vw,1.875rem)] font-bold leading-tight text-balance sm:text-4xl">
            A responsabilidade pela contratação permanece com a empresa contratante.
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="font-semibold text-primary">Responsabilidade jurídica</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                Usar um software de terceiros não transfere o dever de garantir um processo
                seletivo não discriminatório. Quem contrata responde pelos critérios aplicados,
                inclusive os automatizados.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-primary">Responsabilidade reputacional</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                Candidatas e candidatos associam a experiência à marca da empresa, não ao
                fornecedor do ATS. Conhecer o próprio funil é parte do cuidado com a marca
                empregadora.
              </p>
            </div>
          </div>
        </div>
      </Container>

      <Container className="mt-20">
        <SectionHeading kicker="Abordagem" title="Auditar é governança preventiva, não acusação.">
          Uma diferença entre grupos não prova que um sistema discrimina. Ela indica onde olhar. A
          VÉRIA organiza essa leitura para que a investigação seja objetiva, documentada e conduzida
          por pessoas.
        </SectionHeading>
      </Container>

      <NextStep to="/como-funciona" label="Como a VÉRIA mede e compara" />
    </>
  );
}
