export default function LayoutShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <span className="text-sm font-semibold text-emerald-400">
            Cardio Disease Risk Prediction
          </span>
          <nav className="hidden gap-4 text-xs text-slate-300 sm:flex">
            <a href="#about" className="hover:text-emerald-400">About CVD</a>
            <a href="#features" className="hover:text-emerald-400">Input Features</a>
            <a href="#predict" className="hover:text-emerald-400">Predict</a>
            <a href="#models" className="hover:text-emerald-400">Models</a>
          </nav>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-4 py-6">
        {children}
      </main>
      <footer className="border-t border-slate-800 bg-slate-900/80">
        <div className="mx-auto max-w-5xl px-4 py-3 text-xs text-slate-400">
          <p>Cardio Disease Prediction System · Python · Scikit-Learn · FastAPI · Next.js · Tailwind CSS</p>
          <p className="mt-1">Developed by: Your Name / Team</p>
        </div>
      </footer>
    </div>
  );
}
