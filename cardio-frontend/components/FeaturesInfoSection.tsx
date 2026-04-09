import { bmiCategory } from "@/lib/bmi";

export default function FeaturesInfoSection() {
  return (
    <section id="features" className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
      <h2 className="text-lg font-semibold">Input Feature Explanation</h2>
      <p className="mt-2 text-sm text-slate-300">
        Each field on the form corresponds to a feature used by the machine learning model to estimate cardiovascular risk.
      </p>

      <div className="mt-3 grid gap-3 text-xs md:grid-cols-2">
        {/* Age */}
        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3">
          <h3 className="font-semibold">Age (Years)</h3>
          <p>Age in completed years. Typical range: 18–100.</p>
        </div>

        {/* Gender */}
        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3">
          <h3 className="font-semibold">Gender</h3>
          <p>Biological sex (Male / Female). The model internally uses 0 for female and 1 for male.</p>
        </div>

        {/* Height / Weight / BMI */}
        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3">
          <h3 className="font-semibold">Height & Weight</h3>
          <p>Height in centimeters and weight in kilograms are used to auto-calculate BMI.</p>
          <p className="mt-1">
            BMI = weight / (height / 100)². Categories: &lt;18.5 underweight, 18.5–24.9 normal, 25–29.9 overweight, ≥30 obese.
          </p>
        </div>

        {/* Blood pressure */}
        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3">
          <h3 className="font-semibold">Blood Pressure (mmHg)</h3>
          <p>Systolic (upper) and diastolic (lower) pressure values. Very high values indicate hypertension and higher risk.</p>
        </div>

        {/* Cholesterol / Glucose */}
        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3">
          <h3 className="font-semibold">Cholesterol & Glucose Levels</h3>
          <p>Dropdowns: Normal, Above Normal, High. Internally encoded as 1, 2, 3 for the ML model.</p>
        </div>

        {/* Lifestyle */}
        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3">
          <h3 className="font-semibold">Lifestyle Factors</h3>
          <p>Smoking, alcohol intake, and physical activity are represented as Yes/No and mapped to 0 or 1.</p>
        </div>
      </div>
    </section>
  );
}
