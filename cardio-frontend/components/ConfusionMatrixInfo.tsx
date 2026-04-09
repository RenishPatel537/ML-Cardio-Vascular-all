export default function ConfusionMatrixInfo() {
  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
      <h2 className="text-lg font-semibold">Confusion Matrix (Concept)</h2>
      <p className="mt-1 text-sm text-slate-300">
        A confusion matrix compares the model&apos;s predictions with the actual outcomes to show how often it is correct or incorrect.
      </p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-300">
        <li>True Positive: correctly predicted a disease case.</li>
        <li>True Negative: correctly predicted no disease.</li>
        <li>False Positive: predicted disease but the person is healthy.</li>
        <li>False Negative: predicted healthy but the person has disease.</li>
      </ul>
      <p className="mt-1 text-xs text-slate-400">
        These values help understand real-world reliability beyond a single accuracy number.
      </p>
    </section>
  );
}
