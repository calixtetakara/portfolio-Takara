import { useState } from "react";
import { ArrowRight } from "lucide-react";

const QUICK_PICKS = Array.from({ length: 8 }, (_, i) => String(i + 1));

export default function TableNumberScreen({ onValidate }) {
  const [value, setValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (value.trim()) onValidate(value.trim());
  }

  return (
    <section className="max-w-md mx-auto px-5 sm:px-8 py-16 sm:py-24 animate-fade-up">
      <div className="text-center mb-8">
        <h2 className="font-display font-semibold text-2xl sm:text-3xl text-brand-dark">
          Quel est votre numéro de table ?
        </h2>
        <p className="text-neutral-500 text-sm mt-2">Regardez le petit numéro posé sur votre table.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-black/[0.06] rounded-2xl p-6">
        <input
          type="number"
          inputMode="numeric"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Ex. 12"
          autoFocus
          className="w-full text-center font-display font-semibold text-3xl text-brand-dark border-b-2 border-brand-orange/30 focus:border-brand-orange outline-none pb-3 mb-5 bg-transparent"
        />

        <div className="grid grid-cols-4 gap-2 mb-6">
          {QUICK_PICKS.map((n) => (
            <button
              type="button"
              key={n}
              onClick={() => setValue(n)}
              className={`py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
                value === n
                  ? "bg-brand-dark text-white border-brand-dark"
                  : "bg-neutral-50 text-brand-dark border-black/[0.06] hover:border-brand-orange/40"
              }`}
            >
              {n}
            </button>
          ))}
        </div>

        <button
          type="submit"
          disabled={!value.trim()}
          className="w-full flex items-center justify-center gap-2 bg-brand-dark text-white font-display font-semibold py-3.5 rounded-xl disabled:opacity-30 transition-opacity"
        >
          Continuer <ArrowRight size={16} />
        </button>
      </form>
    </section>
  );
}
