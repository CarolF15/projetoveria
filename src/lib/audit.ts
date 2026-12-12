// Regras de auditoria do funil e leitura de CSV. Tudo roda no navegador: nada aqui faz rede.

export type StageKind = "ia" | "humana";

export interface GroupCount {
  group: string;
  entered: number;
  approved: number;
}

export interface Stage {
  name: string;
  kind: StageKind;
  groups: GroupCount[];
}

export interface Dataset {
  process: string;
  stages: Stage[];
}

/** Regra dos 4/5: razão de impacto abaixo deste valor gera alerta de investigação. */
export const IMPACT_THRESHOLD = 0.8;

export const FIRST_STEP_LABEL = "Candidaturas";

export const DEMO_DATASET: Dataset = {
  process: "Analista de Tecnologia",
  stages: [
    {
      name: "Triagem por IA",
      kind: "ia",
      groups: [
        { group: "Mulheres", entered: 500, approved: 250 },
        { group: "Homens", entered: 500, approved: 350 },
      ],
    },
    {
      name: "Teste Técnico",
      kind: "ia",
      groups: [
        { group: "Mulheres", entered: 250, approved: 150 },
        { group: "Homens", entered: 350, approved: 210 },
      ],
    },
    {
      name: "Entrevista",
      kind: "humana",
      groups: [
        { group: "Mulheres", entered: 150, approved: 75 },
        { group: "Homens", entered: 210, approved: 105 },
      ],
    },
    {
      name: "Contratação",
      kind: "humana",
      groups: [
        { group: "Mulheres", entered: 75, approved: 15 },
        { group: "Homens", entered: 105, approved: 32 },
      ],
    },
  ],
};

export interface GroupResult extends GroupCount {
  /** Aprovados na etapa ÷ candidaturas que entraram na etapa (0 a 1). */
  rate: number;
}

export interface StageResult {
  name: string;
  /** Etapa anterior, de onde as candidaturas vieram. */
  from: string;
  kind: StageKind;
  groups: GroupResult[];
  highest: GroupResult | null;
  lowest: GroupResult | null;
  /** Diferença entre a maior e a menor taxa, em pontos percentuais. */
  gapPp: number;
  /** Menor taxa ÷ maior taxa. Nulo quando não há dois grupos comparáveis. */
  ratio: number | null;
  alert: boolean;
}

export function analyzeStage(stage: Stage, from: string): StageResult {
  const groups: GroupResult[] = stage.groups.map((g) => ({
    ...g,
    rate: g.entered > 0 ? g.approved / g.entered : 0,
  }));
  const comparable = groups.filter((g) => g.entered > 0);

  let highest: GroupResult | null = null;
  let lowest: GroupResult | null = null;
  if (comparable.length >= 2) {
    for (const g of comparable) {
      if (highest === null || g.rate > highest.rate) highest = g;
      if (lowest === null || g.rate < lowest.rate) lowest = g;
    }
  }

  let ratio: number | null = null;
  let alert = false;
  let gapPp = 0;
  if (highest !== null && lowest !== null) {
    gapPp = (highest.rate - lowest.rate) * 100;
    if (highest.approved > 0) {
      ratio = lowest.rate / highest.rate;
      // Comparação em inteiros, para que exatamente 0,80 nunca vire alerta por arredondamento.
      alert = lowest.approved * highest.entered * 5 < highest.approved * lowest.entered * 4;
    }
  }

  return { name: stage.name, from, kind: stage.kind, groups, highest, lowest, gapPp, ratio, alert };
}

export function analyzeDataset(dataset: Dataset): StageResult[] {
  return dataset.stages.map((stage, i) =>
    analyzeStage(stage, dataset.stages[i - 1]?.name ?? FIRST_STEP_LABEL),
  );
}

export function listGroups(dataset: Dataset): string[] {
  const seen: string[] = [];
  for (const stage of dataset.stages) {
    for (const g of stage.groups) {
      if (!seen.includes(g.group)) seen.push(g.group);
    }
  }
  return seen;
}

// ---------- Formatação (pt-BR) ----------

const oneDecimal = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });
const twoDecimals = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const integer = new Intl.NumberFormat("pt-BR");

export const formatPercent = (rate: number) => `${oneDecimal.format(rate * 100)}%`;
export const formatPp = (pp: number) => `${oneDecimal.format(pp)} p.p.`;
export const formatRatio = (ratio: number | null) => (ratio === null ? "—" : twoDecimals.format(ratio));
export const formatInt = (n: number) => integer.format(n);

// ---------- CSV ----------

export const CSV_HEADERS = [
  "processo",
  "etapa",
  "tipo_etapa",
  "grupo",
  "entraram",
  "aprovados",
] as const;

export type CsvResult = { ok: true; dataset: Dataset } | { ok: false; errors: string[] };

const KIND_LABEL: Record<StageKind, string> = { ia: "IA", humana: "Humana" };

function csvCell(value: string): string {
  return /[",;\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

export function toCsv(dataset: Dataset): string {
  const lines = [CSV_HEADERS.join(",")];
  for (const stage of dataset.stages) {
    for (const g of stage.groups) {
      lines.push(
        [
          csvCell(dataset.process),
          csvCell(stage.name),
          KIND_LABEL[stage.kind],
          csvCell(g.group),
          String(g.entered),
          String(g.approved),
        ].join(","),
      );
    }
  }
  return `${lines.join("\n")}\n`;
}

function splitLine(line: string, delimiter: string): string[] {
  const cells: string[] = [];
  let current = "";
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const c = line.charAt(i);
    if (quoted) {
      if (c === '"') {
        if (line.charAt(i + 1) === '"') {
          current += '"';
          i++;
        } else {
          quoted = false;
        }
      } else {
        current += c;
      }
    } else if (c === '"') {
      quoted = true;
    } else if (c === delimiter) {
      cells.push(current);
      current = "";
    } else {
      current += c;
    }
  }
  cells.push(current);
  return cells.map((cell) => cell.trim());
}

function plain(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function parseKind(value: string): StageKind | null {
  const v = plain(value);
  if (["ia", "ai", "automatizada", "automatizado", "automatica", "automacao"].includes(v)) return "ia";
  if (["humana", "humano"].includes(v)) return "humana";
  return null;
}

export function parseCsv(text: string): CsvResult {
  const lines = text
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .filter((line) => line.trim() !== "");

  const headerLine = lines[0];
  if (headerLine === undefined) {
    return { ok: false, errors: ["O arquivo está vazio."] };
  }

  const delimiter = headerLine.split(";").length > headerLine.split(",").length ? ";" : ",";
  const headers = splitLine(headerLine, delimiter).map((h) => h.toLowerCase());
  const missing = CSV_HEADERS.filter((h) => !headers.includes(h));
  if (missing.length > 0) {
    return {
      ok: false,
      errors: [
        `Cabeçalho inválido. Colunas ausentes: ${missing.join(", ")}.`,
        `O arquivo precisa ter as colunas: ${CSV_HEADERS.join(", ")}.`,
      ],
    };
  }
  if (lines.length < 2) {
    return { ok: false, errors: ["O arquivo tem cabeçalho, mas nenhuma linha de dados."] };
  }

  const column = (name: (typeof CSV_HEADERS)[number]) => headers.indexOf(name);
  const errors: string[] = [];
  const stages: Stage[] = [];
  let process: string | null = null;

  lines.slice(1).forEach((line, index) => {
    const row = index + 2;
    const cells = splitLine(line, delimiter);
    const get = (name: (typeof CSV_HEADERS)[number]) => cells[column(name)] ?? "";

    const rowProcess = get("processo");
    const stageName = get("etapa");
    const group = get("grupo");
    const kind = parseKind(get("tipo_etapa"));
    const enteredRaw = get("entraram");
    const approvedRaw = get("aprovados");

    const rowErrors: string[] = [];
    if (rowProcess === "") rowErrors.push("processo vazio");
    if (stageName === "") rowErrors.push("etapa vazia");
    if (group === "") rowErrors.push("grupo vazio");
    if (kind === null) rowErrors.push('tipo_etapa deve ser "IA" ou "Humana"');
    if (!/^\d+$/.test(enteredRaw)) rowErrors.push("entraram deve ser um número inteiro");
    if (!/^\d+$/.test(approvedRaw)) rowErrors.push("aprovados deve ser um número inteiro");

    const entered = Number(enteredRaw);
    const approved = Number(approvedRaw);
    if (rowErrors.length === 0 && approved > entered) {
      rowErrors.push("aprovados não pode ser maior que entraram");
    }
    if (rowErrors.length === 0 && process !== null && rowProcess !== process) {
      rowErrors.push("o arquivo deve conter um único processo seletivo");
    }

    if (rowErrors.length > 0 || kind === null) {
      errors.push(`Linha ${row}: ${rowErrors.join("; ")}.`);
      return;
    }
    process ??= rowProcess;

    let stage = stages.find((s) => s.name === stageName);
    if (stage === undefined) {
      stage = { name: stageName, kind, groups: [] };
      stages.push(stage);
    } else if (stage.kind !== kind) {
      errors.push(`Linha ${row}: a etapa "${stageName}" aparece com dois tipos diferentes.`);
      return;
    }
    if (stage.groups.some((g) => g.group === group)) {
      errors.push(`Linha ${row}: o grupo "${group}" está repetido na etapa "${stageName}".`);
      return;
    }
    stage.groups.push({ group, entered, approved });
  });

  if (errors.length === 0) {
    for (const stage of stages) {
      if (stage.groups.length < 2) {
        errors.push(`A etapa "${stage.name}" precisa de pelo menos dois grupos para comparação.`);
      }
    }
  }

  if (errors.length > 0 || process === null) {
    return { ok: false, errors: errors.length > 0 ? errors : ["Nenhuma linha válida encontrada."] };
  }
  return { ok: true, dataset: { process, stages } };
}
