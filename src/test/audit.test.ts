import { describe, expect, it } from "vitest";

import {
  DEMO_DATASET,
  analyzeDataset,
  analyzeStage,
  formatPercent,
  formatPp,
  formatRatio,
  parseCsv,
  toCsv,
} from "@/lib/audit";

const stage = (index: number) => {
  const result = analyzeDataset(DEMO_DATASET)[index];
  if (!result) throw new Error("etapa ausente");
  return result;
};

describe("taxa de avanço, diferença e razão de impacto", () => {
  it("triagem por IA: 50% x 70%, 20 p.p., razão 0,71, com alerta", () => {
    const s = stage(0);
    expect(s.groups.map((g) => formatPercent(g.rate))).toEqual(["50%", "70%"]);
    expect(formatPp(s.gapPp)).toBe("20 p.p.");
    expect(formatRatio(s.ratio)).toBe("0,71");
    expect(s.alert).toBe(true);
    expect(s.kind).toBe("ia");
  });

  it("teste técnico e entrevista: 0 p.p., razão 1,00, sem alerta", () => {
    for (const s of [stage(1), stage(2)]) {
      expect(formatPp(s.gapPp)).toBe("0 p.p.");
      expect(formatRatio(s.ratio)).toBe("1,00");
      expect(s.alert).toBe(false);
    }
  });

  it("contratação: 20% x 30,5%, 10,5 p.p., razão 0,66, com alerta", () => {
    const s = stage(3);
    expect(s.groups.map((g) => formatPercent(g.rate))).toEqual(["20%", "30,5%"]);
    expect(formatPp(s.gapPp)).toBe("10,5 p.p.");
    expect(formatRatio(s.ratio)).toBe("0,66");
    expect(s.alert).toBe(true);
  });

  it("razão exatamente 0,80 não gera alerta; logo abaixo gera", () => {
    const at = analyzeStage(
      { name: "X", kind: "ia", groups: [
        { group: "A", entered: 100, approved: 56 },
        { group: "B", entered: 100, approved: 70 },
      ] },
      "Candidaturas",
    );
    expect(at.alert).toBe(false);
    const below = analyzeStage(
      { name: "X", kind: "ia", groups: [
        { group: "A", entered: 100, approved: 55 },
        { group: "B", entered: 100, approved: 70 },
      ] },
      "Candidaturas",
    );
    expect(below.alert).toBe(true);
  });
});

describe("importação de CSV", () => {
  it("o modelo baixado é lido de volta como os dados de demonstração", () => {
    expect(parseCsv(toCsv(DEMO_DATASET))).toEqual({ ok: true, dataset: DEMO_DATASET });
  });

  it("aceita ponto e vírgula como separador", () => {
    const csv = toCsv(DEMO_DATASET).replace(/,/g, ";");
    expect(parseCsv(csv).ok).toBe(true);
  });

  it("recusa cabeçalho sem colunas obrigatórias", () => {
    const r = parseCsv("processo,etapa,grupo,entraram\nP,E,G,10\n");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors[0]).toContain("tipo_etapa");
  });

  it("recusa valores não numéricos e aprovados maiores que entraram", () => {
    const head = "processo,etapa,tipo_etapa,grupo,entraram,aprovados\n";
    const text = parseCsv(`${head}P,E,IA,A,dez,5\nP,E,IA,B,10,5\n`);
    expect(text.ok).toBe(false);
    const over = parseCsv(`${head}P,E,IA,A,10,11\nP,E,IA,B,10,5\n`);
    expect(over.ok).toBe(false);
  });

  it("recusa tipo de etapa desconhecido e etapa com um único grupo", () => {
    const head = "processo,etapa,tipo_etapa,grupo,entraram,aprovados\n";
    expect(parseCsv(`${head}P,E,Robô,A,10,5\nP,E,Robô,B,10,5\n`).ok).toBe(false);
    expect(parseCsv(`${head}P,E,IA,A,10,5\n`).ok).toBe(false);
  });
});
