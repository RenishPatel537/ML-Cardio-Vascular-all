import type { CardioResponse, ModelName } from "@/lib/types";
import { modelLabels } from "@/lib/constants";

export default function ResultCard({
  result,
  onClose,
}: {
  result: CardioResponse | null;
  onClose: () => void;
}) {
  if (!result) return null;

  const hasRisk = result.cardio === 1;
  const probPercent = Math.round(result.confidence * 100);

  return (
    <section className="mt-4 rounded-xl border border-slate-800 bg-slate-950/80 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase text-slate-400">
            Prediction Result
          </p>
          <p
            className={`mt-1 text-lg font-semibold ${
              hasRisk ? "text-red-400" : "text-emerald-400"
            }`}
          >
            {hasRisk ? "High Risk of Cardiovascular Disease" : "Low Risk of Cardiovascular Disease"}
          </p>
          <p className="mt-1 text-xs text-slate-300">
            Predicted risk probability:{" "}
            <span className="font-semibold">{probPercent}%</span>
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Model used: {modelLabels[result.model]} ({result.model}) · Raw cardio value:{" "}
            <span className="font-semibold">{result.cardio}</span>
          </p>
        </div>
        <button
          onClick={onClose}
          className="rounded-full border border-slate-700 px-2 py-1 text-[11px] text-slate-300 hover:bg-slate-800"
        >
          ✕ Close
        </button>
      </div>
    </section>
  );
}
