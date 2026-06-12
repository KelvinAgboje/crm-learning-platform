"use client";

import { useState } from "react";
import { BadgeCheck, Calculator, RotateCcw, Sparkles } from "lucide-react";

/** Workshop scenario from course-data.json (module 4 exercise "given") */
const SCENARIO = {
  spend: 4_500_000, // monthly sales & marketing spend (₦)
  customers: 90, // new customers / month
  arpu: 25_000, // avg revenue per customer per month (₦)
  margin: 70, // gross margin %
  churn: 5, // monthly churn %
};

/** Worked solution from course-data.json, used for validation */
const SOLUTION = {
  cac: 50_000,
  lifespan: 20,
  clv: 350_000,
  ratio: 7,
  payback: 2.9,
  diagnosis:
    "Excellent unit economics — a 7:1 ratio with sub-3-month payback indicates each customer is highly profitable. A ratio this far above the ~3:1 benchmark suggests the company is likely under-investing in acquisition.",
};

const naira = (n: number, digits = 0) =>
  "₦" + n.toLocaleString("en-NG", { maximumFractionDigits: digits });

function ratioHealth(ratio: number): { label: string; cls: string } {
  if (!isFinite(ratio) || ratio <= 0) return { label: "—", cls: "bg-zinc-100 text-zinc-500" };
  if (ratio < 1) return { label: "Burning capital", cls: "bg-red-100 text-red-700" };
  if (ratio < 3) return { label: "Marginal", cls: "bg-amber-100 text-amber-800" };
  if (ratio <= 5) return { label: "Healthy", cls: "bg-emerald-100 text-emerald-700" };
  return { label: "Strong — maybe under-investing", cls: "bg-blue-100 text-blue-700" };
}

interface Field {
  key: keyof typeof SCENARIO;
  label: string;
  suffix?: string;
  prefix?: string;
  step?: number;
}

const FIELDS: Field[] = [
  { key: "spend", label: "Sales & marketing spend / month", prefix: "₦", step: 100_000 },
  { key: "customers", label: "New customers / month", step: 5 },
  { key: "arpu", label: "Avg revenue per customer / month", prefix: "₦", step: 1_000 },
  { key: "margin", label: "Gross margin", suffix: "%", step: 5 },
  { key: "churn", label: "Monthly customer churn", suffix: "%", step: 0.5 },
];

export function KpiCalculator() {
  const [values, setValues] = useState({ ...SCENARIO });
  const [checked, setChecked] = useState(false);

  const cac = values.customers > 0 ? values.spend / values.customers : NaN;
  const lifespan = values.churn > 0 ? 100 / values.churn : NaN; // months, = 1 ÷ churn rate
  const monthlyProfit = values.arpu * (values.margin / 100);
  const clv = isFinite(lifespan) ? monthlyProfit * lifespan : NaN;
  const ratio = isFinite(cac) && cac > 0 && isFinite(clv) ? clv / cac : NaN;
  const payback = monthlyProfit > 0 && isFinite(cac) ? cac / monthlyProfit : NaN;
  const health = ratioHealth(ratio);

  const close = (a: number, b: number, tol = 0.02) =>
    isFinite(a) && Math.abs(a - b) / b <= tol;

  const checks = [
    { label: "CAC", yours: isFinite(cac) ? naira(cac) : "—", expected: naira(SOLUTION.cac), ok: close(cac, SOLUTION.cac) },
    { label: "Avg lifespan", yours: isFinite(lifespan) ? `${lifespan.toFixed(1)} mo` : "—", expected: `≈ ${SOLUTION.lifespan} mo`, ok: close(lifespan, SOLUTION.lifespan) },
    { label: "CLV", yours: isFinite(clv) ? naira(clv) : "—", expected: naira(SOLUTION.clv), ok: close(clv, SOLUTION.clv) },
    { label: "CLV : CAC", yours: isFinite(ratio) ? `${ratio.toFixed(1)} : 1` : "—", expected: `${SOLUTION.ratio} : 1`, ok: close(ratio, SOLUTION.ratio) },
    { label: "CAC payback", yours: isFinite(payback) ? `${payback.toFixed(1)} mo` : "—", expected: `≈ ${SOLUTION.payback} mo`, ok: close(payback, SOLUTION.payback, 0.05) },
  ];
  const allMatch = checks.every((c) => c.ok);

  const outputs = [
    { label: "CAC", value: isFinite(cac) ? naira(cac) : "—", hint: "spend ÷ new customers" },
    { label: "Avg lifespan", value: isFinite(lifespan) ? `${lifespan.toFixed(1)} mo` : "—", hint: "1 ÷ churn rate" },
    { label: "CLV (margin-adj.)", value: isFinite(clv) ? naira(clv) : "—", hint: "ARPU × margin × lifespan" },
    { label: "CLV : CAC", value: isFinite(ratio) ? `${ratio.toFixed(1)} : 1` : "—", hint: "≈ 3:1 is the benchmark", badge: health },
    { label: "CAC payback", value: isFinite(payback) ? `${payback.toFixed(1)} mo` : "—", hint: "CAC ÷ monthly gross profit" },
  ];

  return (
    <div className="my-8 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.04)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 bg-zinc-50/60 px-5 py-4 sm:px-7">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-950 text-white">
            <Calculator className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-[16px] font-bold tracking-tight text-zinc-950">
              KPI Calculation Workshop
            </h3>
            <p className="text-[13px] text-zinc-500">
              Live calculator — edit the inputs, watch the unit economics react
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            setValues({ ...SCENARIO });
            setChecked(false);
          }}
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 text-[13px] font-semibold text-zinc-600 transition-all duration-150 hover:border-zinc-400 hover:text-zinc-950 active:scale-[0.97]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset to scenario
        </button>
      </div>

      <div className="grid gap-0 sm:grid-cols-2">
        {/* inputs */}
        <div className="space-y-4 border-b border-zinc-100 px-5 py-5 sm:border-b-0 sm:border-r sm:px-7 sm:py-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-zinc-400">
            Inputs
          </p>
          {FIELDS.map((f) => (
            <label key={f.key} className="block">
              <span className="mb-1.5 block text-[13.5px] font-semibold text-zinc-700">
                {f.label}
              </span>
              <span className="flex items-center overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50/50 transition-colors focus-within:border-zinc-500 focus-within:bg-white">
                {f.prefix && (
                  <span className="pl-3.5 text-[15px] font-semibold text-zinc-400">
                    {f.prefix}
                  </span>
                )}
                <input
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step={f.step}
                  value={values[f.key]}
                  onChange={(e) => {
                    setChecked(false);
                    setValues((v) => ({ ...v, [f.key]: Number(e.target.value) }));
                  }}
                  className="h-11 w-full bg-transparent px-3 text-[15.5px] font-semibold tabular-nums text-zinc-900 outline-none"
                />
                {f.suffix && (
                  <span className="pr-3.5 text-[15px] font-semibold text-zinc-400">
                    {f.suffix}
                  </span>
                )}
              </span>
            </label>
          ))}
        </div>

        {/* outputs */}
        <div className="space-y-3 px-5 py-5 sm:px-7 sm:py-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-zinc-400">
            Results
          </p>
          {outputs.map((o) => (
            <div
              key={o.label}
              className="flex items-center justify-between gap-3 rounded-xl border border-zinc-100 bg-zinc-50/50 px-4 py-3"
            >
              <div>
                <p className="text-[13.5px] font-semibold text-zinc-700">{o.label}</p>
                <p className="text-[12px] text-zinc-400">{o.hint}</p>
              </div>
              <div className="text-right">
                <p className="text-[17px] font-extrabold tabular-nums tracking-tight text-zinc-950">
                  {o.value}
                </p>
                {o.badge && (
                  <span
                    className={`mt-0.5 inline-block rounded-full px-2 py-0.5 text-[11px] font-bold ${o.badge.cls}`}
                  >
                    {o.badge.label}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* validation against the worked solution */}
      <div className="border-t border-zinc-100 px-5 py-5 sm:px-7">
        {!checked ? (
          <button
            onClick={() => setChecked(true)}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-zinc-950 px-6 text-[14.5px] font-semibold text-white transition-all duration-150 hover:opacity-80 active:scale-[0.97]"
          >
            <BadgeCheck className="h-4.5 w-4.5" />
            Check against the worked solution
          </button>
        ) : (
          <div className="animate-fade-up space-y-4">
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {checks.map((c) => (
                <div
                  key={c.label}
                  className={`rounded-xl border px-4 py-3 ${
                    c.ok ? "border-emerald-200 bg-emerald-50/60" : "border-red-200 bg-red-50/60"
                  }`}
                >
                  <p className="text-[12px] font-bold uppercase tracking-wide text-zinc-500">
                    {c.label} {c.ok ? "✓" : "✗"}
                  </p>
                  <p className="text-[14px] font-semibold tabular-nums text-zinc-900">
                    {c.yours}
                    <span className="font-normal text-zinc-400"> · expected {c.expected}</span>
                  </p>
                </div>
              ))}
            </div>
            <div
              className={`flex items-start gap-3 rounded-xl border px-4 py-3.5 ${
                allMatch
                  ? "border-emerald-300 bg-emerald-50/70"
                  : "border-amber-300 bg-amber-50/70"
              }`}
            >
              <Sparkles
                className={`mt-0.5 h-5 w-5 shrink-0 ${allMatch ? "text-emerald-600" : "text-amber-600"}`}
              />
              <div>
                <p className="text-[14.5px] font-bold text-zinc-900">
                  {allMatch
                    ? "Spot on — your numbers match the worked solution."
                    : "Your inputs differ from the workshop scenario — reset to compare like-for-like."}
                </p>
                <p className="mt-1 text-[14px] leading-relaxed text-zinc-700">
                  <span className="font-semibold">Diagnosis:</span> {SOLUTION.diagnosis}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
