import { Link } from "@tanstack/react-router";
import { Bot, CircleCheck, Download, RotateCcw, TriangleAlert, Upload, Users } from "lucide-react";
import { useId, useMemo, useState, type ChangeEvent, type DragEvent, type ReactNode } from "react";

import { Card, Disclaimer } from "@/components/site";
import {
  CSV_HEADERS,
  DEMO_DATASET,
  FIRST_STEP_LABEL,
  IMPACT_THRESHOLD,
  analyzeDataset,
  formatInt,
  formatPercent,
  formatPp,
  formatRatio,
  listGroups,
  parseCsv,
  toCsv,
  type Dataset,
  type StageKind,
  type StageResult,
} from "@/lib/audit";
import { deliverFile } from "@/lib/download";
import { cn } from "@/lib/utils";

type Status = "pendente" | "investigacao" | "revisado";
type KindFilter = "todas" | StageKind;
type View = "taxas" | "funil";

const STATUS_LABEL: Record<Status, string> = {
  pendente: "Pendente",
  investigacao: "Em investigação",
  revisado: "Revisado com plano de ação",
};
const STATUS_STYLE: Record<Status, string> = {
  pendente: "bg-attention-soft text-attention",
  investigacao: "bg-lilac text-primary-strong",
  revisado: "bg-ok-soft text-ok",
};
const KIND_LABEL: Record<StageKind, string> = { ia: "Etapa automatizada (IA)", humana: "Etapa humana" };
const GROUP_COLORS = ["bg-primary", "bg-men", "bg-lavender", "bg-attention"];
const threshold = formatRatio(IMPACT_THRESHOLD);

function isStatus(value: string): value is Status {
  return value === "pendente" || value === "investigacao" || value === "revisado";
}

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label}>
      <p className="mb-1.5 text-xs font-medium text-muted-foreground">{label}</p>
      <div className="inline-flex flex-wrap gap-1 rounded-md border border-border bg-card p-1">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
            className={cn(
              "rounded-md px-3.5 py-1.5 text-sm font-medium transition-all duration-200 motion-safe:active:scale-[0.97]",
              value === o.value
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function KindBadge({ kind }: { kind: StageKind }) {
  const Icon = kind === "ia" ? Bot : Users;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium",
        kind === "ia" ? "bg-lilac text-primary-strong" : "bg-secondary text-muted-foreground",
      )}
    >
      <Icon className="size-3.5" />
      {KIND_LABEL[kind]}
    </span>
  );
}

function Kpi({ label, value, hint }: { label: string; value: ReactNode; hint: string }) {
  return (
    <div className="scroll-reveal rounded-lg border border-border bg-card p-5 transition-[transform,border-color,box-shadow] duration-300 hover:border-lavender hover:shadow-soft motion-safe:hover:-translate-y-0.5">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <p className="mt-2 font-bold tabular-nums text-3xl tracking-tight">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}

function stageTitle(stage: StageResult) {
  return `${stage.from} → ${stage.name}`;
}

export function Dashboard() {
  const inputId = useId();
  const [dataset, setDataset] = useState<Dataset>(DEMO_DATASET);
  const [fileName, setFileName] = useState<string | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [kind, setKind] = useState<KindFilter>("todas");
  const [view, setView] = useState<View>("taxas");
  const [hidden, setHidden] = useState<string[]>([]);
  const [statuses, setStatuses] = useState<Record<string, Status>>({});
  const [dragging, setDragging] = useState(false);

  const results = useMemo(() => analyzeDataset(dataset), [dataset]);
  const groups = useMemo(() => listGroups(dataset), [dataset]);
  const colorOf = (group: string) =>
    GROUP_COLORS[groups.indexOf(group) % GROUP_COLORS.length] ?? "bg-primary";

  const visibleStages = results.filter((s) => kind === "todas" || s.kind === kind);
  const alerts = results.filter((s) => s.alert);
  const statusOf = (name: string): Status => statuses[name] ?? "pendente";
  const openAlerts = alerts.filter((s) => statusOf(s.name) !== "revisado").length;
  const total = (dataset.stages[0]?.groups ?? []).reduce((sum, g) => sum + g.entered, 0);
  const ratios = results.flatMap((s) => (s.ratio === null ? [] : [s.ratio]));
  const minRatio = ratios.length > 0 ? Math.min(...ratios) : null;

  function applyDataset(next: Dataset, name: string | null) {
    setDataset(next);
    setFileName(name);
    setErrors([]);
    setStatuses({});
    setHidden([]);
    setKind("todas");
  }

  async function loadFile(file: File) {
    if (!/\.csv$/i.test(file.name)) {
      setErrors(["O arquivo precisa estar no formato .csv."]);
      return;
    }
    const parsed = parseCsv(await file.text());
    if (parsed.ok) applyDataset(parsed.dataset, file.name);
    else setErrors(parsed.errors);
  }

  function onInput(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (file) void loadFile(file);
  }

  function onDrop(e: DragEvent<HTMLLabelElement>) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) void loadFile(file);
  }

  function toggleGroup(group: string) {
    setHidden((prev) => {
      if (prev.includes(group)) return prev.filter((g) => g !== group);
      return prev.length + 1 >= groups.length ? prev : [...prev, group];
    });
  }

  function downloadTemplate() {
    const blob = new Blob([toCsv(DEMO_DATASET)], { type: "text/csv;charset=utf-8" });
    void deliverFile(blob, "veria-modelo-funil.csv");
  }

  return (
    <div className="grid gap-8">
      <Disclaimer className="sticky top-3 z-30 shadow-soft" />

      {/* Cabeçalho do processo */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[11px] font-extrabold uppercase tracking-wide text-muted-foreground">
            Processo seletivo
          </p>
          <h2 className="mt-1 font-bold text-3xl tracking-tight">{dataset.process}</h2>
          <p className="mt-1 text-sm text-muted-foreground" data-testid="fonte-dados">
            {fileName === null
              ? "Fonte: dados demonstrativos fictícios"
              : `Fonte: ${fileName} (processado neste navegador)`}
          </p>
        </div>
        {fileName !== null ? (
          <button
            type="button"
            onClick={() => applyDataset(DEMO_DATASET, null)}
            className="inline-flex items-center gap-2 rounded-md border border-input bg-card px-4 py-2 text-sm font-semibold transition-all duration-200 hover:border-primary hover:text-primary hover:shadow-soft motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.98]"
          >
            <RotateCcw className="size-4" />
            Restaurar dados de demonstração
          </button>
        ) : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi label="Candidaturas" value={formatInt(total)} hint="Entrada na primeira etapa" />
        <Kpi label="Etapas analisadas" value={results.length} hint="Automatizadas e humanas" />
        <Kpi
          label="Alertas em aberto"
          value={`${openAlerts} de ${alerts.length}`}
          hint="Ainda sem plano de ação"
        />
        <Kpi
          label="Menor razão de impacto"
          value={formatRatio(minRatio)}
          hint={`Referência: ${threshold} (regra dos 4/5)`}
        />
      </div>

      {/* Filtros + gráficos */}
      <Card className="p-5 sm:p-7">
        <div className="flex flex-wrap items-end gap-x-8 gap-y-4">
          <Segmented<View>
            label="Visualização"
            value={view}
            onChange={setView}
            options={[
              { value: "taxas", label: "Taxas por etapa" },
              { value: "funil", label: "Funil" },
            ]}
          />
          <Segmented<KindFilter>
            label="Tipo de etapa"
            value={kind}
            onChange={setKind}
            options={[
              { value: "todas", label: "Todas" },
              { value: "ia", label: "IA" },
              { value: "humana", label: "Humanas" },
            ]}
          />
          <div role="group" aria-label="Grupos exibidos">
            <p className="mb-1.5 text-xs font-medium text-muted-foreground">Grupos exibidos</p>
            <div className="flex flex-wrap gap-2">
              {groups.map((g) => {
                const on = !hidden.includes(g);
                return (
                  <button
                    key={g}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggleGroup(g)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-sm font-medium transition-all duration-200 hover:border-lavender motion-safe:active:scale-[0.97]",
                      on ? "border-input bg-card" : "border-border bg-secondary text-muted-foreground",
                    )}
                  >
                    <span className={cn("size-2.5 rounded-full", on ? colorOf(g) : "bg-border")} />
                    {g}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-8">
          {visibleStages.length === 0 ? (
            <p className="rounded-lg bg-secondary px-4 py-6 text-center text-sm text-muted-foreground">
              Nenhuma etapa deste tipo no processo carregado.
            </p>
          ) : view === "taxas" ? (
            <ul className="grid gap-5 lg:grid-cols-2">
              {visibleStages.map((stage) => (
                <li
                  key={stage.name}
                  data-testid={`etapa-${stage.name}`}
                  className={cn(
                    "rounded-lg border p-5",
                    stage.alert ? "border-attention/40 bg-attention-soft/40" : "border-border",
                  )}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="min-w-0 font-semibold">{stageTitle(stage)}</h3>
                    <KindBadge kind={stage.kind} />
                  </div>
                  <div className="mt-4 grid gap-3">
                    {stage.groups
                      .filter((g) => !hidden.includes(g.group))
                      .map((g) => (
                        <div key={g.group}>
                          <div className="flex items-baseline justify-between gap-3 text-sm">
                            <span className="font-medium">{g.group}</span>
                            <span className="font-semibold tabular-nums text-muted-foreground">
                              {formatInt(g.approved)} de {formatInt(g.entered)} ·{" "}
                              <span className="font-medium text-foreground">{formatPercent(g.rate)}</span>
                            </span>
                          </div>
                          <div className="mt-1.5 h-3 overflow-hidden rounded-sm bg-secondary">
                            <div
                              className={cn("h-full rounded-sm transition-[width] duration-500", colorOf(g.group))}
                              style={{ width: `${Math.min(100, g.rate * 100)}%` }}
                            />
                          </div>
                        </div>
                      ))}
                  </div>
                  <dl className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-4 text-sm">
                    <div>
                      <dt className="text-xs text-muted-foreground">Diferença</dt>
                      <dd className="font-bold tabular-nums">{formatPp(stage.gapPp)}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">Razão de impacto</dt>
                      <dd className="font-bold tabular-nums">{formatRatio(stage.ratio)}</dd>
                    </div>
                    <div className="ml-auto">
                      {stage.ratio === null ? (
                        <span className="rounded-md bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
                          Sem base para comparação
                        </span>
                      ) : stage.alert ? (
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-attention-soft px-3 py-1 text-xs font-semibold text-attention">
                          <TriangleAlert className="size-3.5" />
                          Abaixo de {threshold} — investigar
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-ok-soft px-3 py-1 text-xs font-semibold text-ok">
                          <CircleCheck className="size-3.5" />
                          Dentro da referência
                        </span>
                      )}
                    </div>
                  </dl>
                </li>
              ))}
            </ul>
          ) : (
            <FunnelView
              dataset={dataset}
              stages={visibleStages}
              groups={groups.filter((g) => !hidden.includes(g))}
              colorOf={colorOf}
            />
          )}
        </div>
      </Card>

      {/* Alertas */}
      <section aria-labelledby="alertas-titulo">
        <h2 id="alertas-titulo" className="font-bold text-2xl tracking-tight">
          Alertas explicáveis
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Etapas com razão de impacto abaixo de {threshold}. Cada alerta é um convite à investigação
          humana, não uma conclusão.
        </p>
        {alerts.length === 0 ? (
          <p className="mt-5 flex items-center gap-2 rounded-lg border border-border bg-ok-soft px-4 py-4 text-sm text-ok">
            <CircleCheck className="size-4 shrink-0" />
            Nenhuma etapa abaixo da referência de {threshold} neste processo.
          </p>
        ) : (
          <ul className="mt-5 grid gap-5 lg:grid-cols-2">
            {alerts.map((stage) => {
              const status = statusOf(stage.name);
              const low = stage.lowest;
              const high = stage.highest;
              return (
                <li key={stage.name} data-testid={`alerta-${stage.name}`}>
                  <Card
                    className={cn(
                      "h-full",
                      stage.kind === "ia" && "border-lavender border-l-4 border-l-primary bg-secondary",
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <KindBadge kind={stage.kind} />
                      <span
                        className={cn("rounded-md px-3 py-1 text-xs font-semibold", STATUS_STYLE[status])}
                      >
                        {STATUS_LABEL[status]}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-semibold">
                      {stage.kind === "ia" ? "Alerta de atenção da etapa de IA" : "Alerta de atenção da etapa humana"}
                    </h3>
                    <p className="text-sm text-muted-foreground">{stageTitle(stage)}</p>
                    {low && high ? (
                      <p className="mt-4 text-sm leading-relaxed">
                        <strong>{low.group}</strong> avançaram a {formatPercent(low.rate)} (
                        {formatInt(low.approved)} de {formatInt(low.entered)}) e{" "}
                        <strong>{high.group}</strong> a {formatPercent(high.rate)} (
                        {formatInt(high.approved)} de {formatInt(high.entered)}). A diferença é de{" "}
                        <strong>{formatPp(stage.gapPp)}</strong> e a razão de impacto é{" "}
                        <strong>{formatRatio(stage.ratio)}</strong>, abaixo da referência de {threshold}.
                      </p>
                    ) : null}
                    <p className="mt-3 rounded-md border border-border bg-background px-3 py-2.5 text-sm leading-relaxed text-muted-foreground">
                      {stage.kind === "ia"
                        ? "Próximo passo sugerido: revisar critérios e variáveis do ranqueamento com o fornecedor e fazer revisão manual às cegas de uma amostra de reprovados."
                        : "Próximo passo sugerido: verificar a padronização dos critérios de avaliação e a documentação das devolutivas desta etapa."}{" "}
                      <Link to="/recomendacoes" className="font-semibold text-primary underline-offset-4 hover:underline">
                        Ver recomendações
                      </Link>
                    </p>
                    <label className="mt-5 block text-sm font-medium">
                      Status da investigação
                      <select
                        value={status}
                        onChange={(e) => {
                          const next = e.target.value;
                          if (isStatus(next)) setStatuses((prev) => ({ ...prev, [stage.name]: next }));
                        }}
                        className="mt-1.5 block w-full rounded-lg border border-input bg-card px-3 py-2.5 text-sm font-normal focus-visible:outline-2 focus-visible:outline-ring"
                      >
                        {(Object.keys(STATUS_LABEL) as Status[]).map((s) => (
                          <option key={s} value={s}>
                            {STATUS_LABEL[s]}
                          </option>
                        ))}
                      </select>
                    </label>
                  </Card>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Importação */}
      <Card className="p-5 sm:p-7">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="font-bold text-2xl tracking-tight">Importar seu funil em CSV</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              O arquivo é lido e calculado neste navegador. Nenhum dado é enviado a servidores. Use
              apenas contagens agregadas por etapa e grupo — sem nomes ou dados pessoais.
            </p>
            <p className="mt-4 text-xs font-medium text-muted-foreground">Colunas obrigatórias</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {CSV_HEADERS.map((h) => (
                <li key={h} className="rounded-md bg-secondary px-2 py-1 font-semibold tabular-nums text-xs">
                  {h}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              <span className="font-semibold tabular-nums">tipo_etapa</span>: “IA” ou “Humana”.{" "}
              <span className="font-semibold tabular-nums">entraram</span> e <span className="font-semibold tabular-nums">aprovados</span>:
              números inteiros. A primeira etapa parte de “{FIRST_STEP_LABEL}”.
            </p>
            <button
              type="button"
              onClick={downloadTemplate}
              className="mt-5 inline-flex items-center gap-2 rounded-md border border-input bg-card px-4 py-2 text-sm font-semibold hover:border-primary hover:text-primary"
            >
              <Download className="size-4" />
              Baixar modelo CSV
            </button>
          </div>
          <div>
            <label
              htmlFor={inputId}
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
              className={cn(
                "group flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-6 py-10 text-center transition-[border-color,background-color,transform] duration-200 focus-within:border-primary motion-safe:hover:-translate-y-0.5",
                dragging ? "border-primary bg-lilac" : "border-lavender bg-lilac/40 hover:bg-lilac",
              )}
            >
              <Upload className="size-6 text-primary transition-transform duration-200 motion-safe:group-hover:-translate-y-1" />
              <span className="font-semibold">Selecionar arquivo CSV</span>
              <span className="text-sm text-muted-foreground">ou arraste o arquivo para esta área</span>
              <input
                id={inputId}
                type="file"
                accept=".csv,text/csv"
                className="sr-only"
                onChange={onInput}
              />
            </label>
            {errors.length > 0 ? (
              <div role="alert" className="mt-4 rounded-lg border border-attention/40 bg-attention-soft px-4 py-3 text-sm">
                <p className="font-semibold text-attention">
                  Não foi possível importar o arquivo. Os dados atuais foram mantidos.
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {errors.slice(0, 6).map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
                {errors.length > 6 ? (
                  <p className="mt-2 text-muted-foreground">E mais {errors.length - 6} ocorrência(s).</p>
                ) : null}
              </div>
            ) : fileName !== null ? (
              <p role="status" className="mt-4 flex items-center gap-2 rounded-lg bg-ok-soft px-4 py-3 text-sm text-ok">
                <CircleCheck className="size-4 shrink-0" />
                {fileName} importado. Painel recalculado.
              </p>
            ) : null}
          </div>
        </div>
      </Card>
    </div>
  );
}

function FunnelView({
  dataset,
  stages,
  groups,
  colorOf,
}: {
  dataset: Dataset;
  stages: StageResult[];
  groups: string[];
  colorOf: (group: string) => string;
}) {
  const first = dataset.stages[0];
  const base = (group: string) => first?.groups.find((g) => g.group === group)?.entered ?? 0;
  const steps = [
    {
      name: FIRST_STEP_LABEL,
      kind: null as StageKind | null,
      count: (group: string) => base(group),
    },
    ...stages.map((s) => ({
      name: s.name,
      kind: s.kind as StageKind | null,
      count: (group: string) => s.groups.find((g) => g.group === group)?.approved ?? 0,
    })),
  ];
  return (
    <ol className="grid gap-4">
      {steps.map((step) => (
        <li
          key={step.name}
          className="grid gap-3 rounded-lg border border-border p-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:items-center"
        >
          <div>
            <p className="font-semibold">{step.name}</p>
            {step.kind ? (
              <p className="text-xs text-muted-foreground">{step.kind === "ia" ? "Aprovados pela etapa de IA" : "Aprovados pela etapa humana"}</p>
            ) : (
              <p className="text-xs text-muted-foreground">Entrada do funil</p>
            )}
          </div>
          <div className="grid gap-2">
            {groups.map((g) => {
              const count = step.count(g);
              const share = base(g) > 0 ? count / base(g) : 0;
              return (
                <div
                  key={g}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 text-xs sm:grid-cols-[5.5rem_minmax(0,1fr)_7.5rem] sm:text-sm"
                >
                  <span className="truncate text-muted-foreground">{g}</span>
                  <div className="col-span-2 row-start-2 h-5 overflow-hidden rounded-sm bg-secondary sm:col-span-1 sm:row-start-auto">
                    <div
                      className={cn("h-full rounded-sm transition-[width] duration-500", colorOf(g))}
                      style={{ width: `${Math.min(100, share * 100)}%` }}
                    />
                  </div>
                  <span className="text-right font-semibold tabular-nums">
                    {formatInt(count)} <span className="text-muted-foreground">· {formatPercent(share)}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </li>
      ))}
      <p className="text-xs text-muted-foreground">
        Percentuais em relação às candidaturas iniciais de cada grupo.
      </p>
    </ol>
  );
}
