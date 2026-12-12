import { createFileRoute } from "@tanstack/react-router";

import { Dashboard } from "@/components/demo/dashboard";
import { Container, NextStep, PageIntro } from "@/components/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/demonstracao")({
  head: () =>
    seo(
      "Demonstração Interativa",
      "Painel de auditoria com funil por etapa, comparação entre grupos, alertas explicáveis e importação de CSV processada no próprio navegador.",
    ),
  component: Demonstracao,
});

function Demonstracao() {
  return (
    <>
      <PageIntro
        n="04"
        eyebrow="Demonstração Interativa"
        title="O painel de auditoria, funcionando no seu navegador."
        lead="Explore um processo seletivo fictício ou importe o seu próprio funil em CSV. Todos os cálculos acontecem neste dispositivo."
      />
      <Container className="mt-10">
        <Dashboard />
      </Container>
      <NextStep to="/recomendacoes" label="O que fazer diante de um alerta" />
    </>
  );
}
