export default function ModelsInfoSection() {
  return (
    <section id="models" className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
      <h2 className="text-lg font-semibold">Model Information</h2>
      <p className="mt-1 text-sm text-slate-300">
        Multiple machine learning models were trained and evaluated; Random Forest is recommended as the default model.
      </p>

      <div className="mt-3 grid gap-3 text-xs md:grid-cols-2">
        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3">
          <h3 className="font-semibold">Random Forest (rf)</h3>
          <p>An ensemble of many decision trees that improves accuracy and reduces overfitting.</p>
          <p className="mt-1">Accuracy: 72.98% · ROC-AUC: 0.79 · Cross-validation: 0.73.</p>
          <p className="mt-1">Good at handling complex feature interactions with robust performance.</p>
        </div>

        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3">
          <h3 className="font-semibold">Decision Tree (dt)</h3>
          <p>A tree-based model that splits data into branches based on feature thresholds.</p>
          <p className="mt-1">Accuracy: 72.73% · ROC-AUC: 0.79.</p>
          <p className="mt-1">Easy to interpret and fast but more prone to overfitting.</p>
        </div>

        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3">
          <h3 className="font-semibold">Gradient Boosting (gb)</h3>
          <p>An ensemble that builds trees sequentially, correcting previous errors.</p>
          <p className="mt-1">Accuracy: 73.17% (highest) · ROC-AUC: 0.80 (best).</p>
          <p className="mt-1">Offers high predictive power and captures complex patterns.</p>
        </div>

        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3">
          <h3 className="font-semibold">Logistic Regression (lgr)</h3>
          <p>A statistical model for binary classification problems such as risk vs no risk.</p>
          <p className="mt-1">Accuracy: 72.39% · ROC-AUC: 0.78.</p>
          <p className="mt-1">Used as an interpretable baseline for comparison.</p>
        </div>
      </div>
    </section>
  );
}
