export default function LandingSection() {
  return (
    <section className="mt-4 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-6 shadow-xl">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl space-y-3">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Cardio Disease Risk Prediction System
          </h1>
          <p className="text-sm text-slate-300">
            This system predicts the risk of cardiovascular disease using machine learning models based on a person&apos;s health and lifestyle data.
          </p>
          <ul className="mt-2 grid gap-2 text-xs text-slate-200 sm:grid-cols-2">
            <li className="flex items-center gap-2">
              <span className="text-lg">📊</span>
              <span>Uses medical and lifestyle parameters.</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-lg">🤖</span>
              <span>Powered by machine learning models.</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-lg">⚡</span>
              <span>Instant risk prediction.</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-lg">🔒</span>
              <span>No data stored permanently.</span>
            </li>
          </ul>
          <a
            href="#predict"
            className="mt-4 inline-flex items-center justify-center rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
          >
            Check Your Heart Disease Risk
          </a>
        </div>
      </div>
    </section>
  );
}
