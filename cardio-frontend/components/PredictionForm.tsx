"use client";

import { useState, useMemo } from "react";
import { calcBmi, bmiCategory } from "@/lib/bmi";
import { predictCardio } from "@/lib/api";
import type { CardioResponse, ModelName } from "@/lib/types";
import {
  genderOptions,
  yesNoOptions,
  cholOptions,
  glucOptions,
  modelOptions,
} from "@/lib/constants";
import ResultCard from "./ResultCard";

interface FormState {
  age: string;
  gender: string;
  height: string;
  weight: string;
  ap_hi: string;
  ap_lo: string;
  cholesterol: string;
  gluc: string;
  smoke: string;
  alco: string;
  active: string;
}

const initialForm: FormState = {
  age: "",
  gender: "",
  height: "",
  weight: "",
  ap_hi: "",
  ap_lo: "",
  cholesterol: "",
  gluc: "",
  smoke: "0",
  alco: "0",
  active: "1",
};

export default function PredictionForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [model, setModel] = useState<ModelName>("rf");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CardioResponse | null>(null);

  const bmi = useMemo(
    () => calcBmi(Number(form.weight), Number(form.height)),
    [form.weight, form.height]
  );

  const bmiTag = bmiCategory(bmi);

  function update<K extends keyof FormState>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const payload = {
        age: Number(form.age),
        gender: Number(form.gender) as 0 | 1,
        height: Number(form.height),
        weight: Number(form.weight),
        ap_hi: Number(form.ap_hi),
        ap_lo: Number(form.ap_lo),
        cholesterol: Number(form.cholesterol) as 1 | 2 | 3,
        gluc: Number(form.gluc) as 1 | 2 | 3,
        smoke: Number(form.smoke) as 0 | 1,
        alco: Number(form.alco) as 0 | 1,
        active: Number(form.active) as 0 | 1,
        bmi,
      };

      Object.entries(payload).forEach(([k, v]) => {
        if (Number.isNaN(v)) {
          throw new Error(`Please fill a valid value for ${k}.`);
        }
      });

      const r = await predictCardio(model, payload);
      setResult(r);
    } catch (err: any) {
      setError(err.message ?? "Prediction failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="predict"
      className="rounded-xl border border-slate-800 bg-slate-900/60 p-4"
    >
      <h2 className="text-lg font-semibold">Prediction Form</h2>
      <p className="mt-1 text-sm text-slate-300">
        Enter your personal, medical, and lifestyle information to estimate your cardiovascular disease risk.
      </p>

      <form onSubmit={onSubmit} className="mt-4 space-y-4 text-xs">
        {/* Model selection */}
        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3">
          <h3 className="mb-2 text-xs font-semibold">Model Selection</h3>
          <div className="flex flex-wrap gap-2">
            {modelOptions.map((m) => (
              <button
                key={m.value}
                type="button"
                onClick={() => setModel(m.value)}
                className={`rounded-full px-3 py-1 text-[11px] ${
                  model === m.value
                    ? "bg-emerald-500 text-slate-950"
                    : "bg-slate-800 text-slate-200 hover:bg-slate-700"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
          <p className="mt-1 text-[11px] text-slate-400">
            Random Forest is the recommended default model for stable and accurate predictions.
          </p>
        </div>

        {/* Personal information */}
        <div className="grid gap-3 md:grid-cols-3">
          <div>
            <label className="mb-1 block text-[11px] font-semibold">
              Age (Years)
            </label>
            <input
              type="number"
              min={18}
              max={100}
              value={form.age}
              onChange={(e) => update("age", e.target.value)}
              className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs outline-none focus:ring-1 focus:ring-emerald-500"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-semibold">
              Gender
            </label>
            <select
              value={form.gender}
              onChange={(e) => update("gender", e.target.value)}
              className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs outline-none focus:ring-1 focus:ring-emerald-500"
              required
            >
              <option value="">Select</option>
              {genderOptions.map((g) => (
                <option key={g.value} value={g.value}>
                  {g.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Height / weight / BMI */}
        <div className="grid gap-3 md:grid-cols-3">
          <div>
            <label className="mb-1 block text-[11px] font-semibold">
              Height (cm)
            </label>
            <input
              type="number"
              min={120}
              max={220}
              value={form.height}
              onChange={(e) => update("height", e.target.value)}
              className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs outline-none focus:ring-1 focus:ring-emerald-500"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-semibold">
              Weight (kg)
            </label>
            <input
              type="number"
              min={30}
              max={200}
              value={form.weight}
              onChange={(e) => update("weight", e.target.value)}
              className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs outline-none focus:ring-1 focus:ring-emerald-500"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-semibold">
              BMI (Auto Calculated)
            </label>
            <div className="flex items-center justify-between rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs">
              <span>{bmi || "-"}</span>
              <span className="text-[11px] text-slate-400">{bmiTag}</span>
            </div>
            <p className="mt-1 text-[11px] text-slate-500">
              BMI = weight / (height/100)². This field is read-only.
            </p>
          </div>
        </div>

        {/* Blood pressure */}
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-[11px] font-semibold">
              Systolic Blood Pressure (mmHg)
            </label>
            <input
              type="number"
              min={90}
              max={200}
              value={form.ap_hi}
              onChange={(e) => update("ap_hi", e.target.value)}
              className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs outline-none focus:ring-1 focus:ring-emerald-500"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-semibold">
              Diastolic Blood Pressure (mmHg)
            </label>
            <input
              type="number"
              min={60}
              max={130}
              value={form.ap_lo}
              onChange={(e) => update("ap_lo", e.target.value)}
              className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs outline-none focus:ring-1 focus:ring-emerald-500"
              required
            />
          </div>
        </div>

        {/* Cholesterol & glucose */}
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-[11px] font-semibold">
              Cholesterol Level
            </label>
            <select
              value={form.cholesterol}
              onChange={(e) => update("cholesterol", e.target.value)}
              className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs outline-none focus:ring-1 focus:ring-emerald-500"
              required
            >
              <option value="">Select</option>
              {cholOptions.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-semibold">
              Blood Glucose Level
            </label>
            <select
              value={form.gluc}
              onChange={(e) => update("gluc", e.target.value)}
              className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs outline-none focus:ring-1 focus:ring-emerald-500"
              required
            >
              <option value="">Select</option>
              {glucOptions.map((g) => (
                <option key={g.value} value={g.value}>
                  {g.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Lifestyle */}
        <div className="grid gap-3 md:grid-cols-3">
          <div>
            <label className="mb-1 block text-[11px] font-semibold">
              Do You Smoke?
            </label>
            <select
              value={form.smoke}
              onChange={(e) => update("smoke", e.target.value)}
              className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs outline-none focus:ring-1 focus:ring-emerald-500"
            >
              {yesNoOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-semibold">
              Alcohol Consumption
            </label>
            <select
              value={form.alco}
              onChange={(e) => update("alco", e.target.value)}
              className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs outline-none focus:ring-1 focus:ring-emerald-500"
            >
              {yesNoOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-semibold">
              Physically Active?
            </label>
            <select
              value={form.active}
              onChange={(e) => update("active", e.target.value)}
              className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs outline-none focus:ring-1 focus:ring-emerald-500"
            >
              {yesNoOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <p className="text-[11px] text-red-400">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 disabled:opacity-60"
        >
          {loading ? "Predicting..." : "Predict Heart Disease Risk"}
        </button>
      </form>

      <ResultCard result={result} onClose={() => setResult(null)} />
    </section>
  );
}
