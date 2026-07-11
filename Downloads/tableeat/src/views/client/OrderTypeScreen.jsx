import { UtensilsCrossed, ShoppingBag } from "lucide-react";

export default function OrderTypeScreen({ onChoose }) {
  return (
    <section className="max-w-lg mx-auto px-5 sm:px-8 py-16 sm:py-24 animate-fade-up">
      <div className="text-center mb-8">
        <h2 className="font-display font-semibold text-2xl sm:text-3xl text-brand-dark">
          Comment souhaitez-vous être servi ?
        </h2>
        <p className="text-neutral-500 text-sm mt-2">Vous pourrez toujours changer ce choix plus tard.</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => onChoose("sur_place")}
          className="flex flex-col items-center gap-3 bg-white border border-black/[0.06] rounded-2xl py-9 hover:border-brand-orange/40 hover:shadow-md hover:-translate-y-0.5 transition-all"
        >
          <div className="w-12 h-12 rounded-xl bg-brand-orange/10 flex items-center justify-center">
            <UtensilsCrossed size={22} className="text-brand-orange" />
          </div>
          <span className="font-display font-semibold text-brand-dark">Sur place</span>
        </button>
        <button
          onClick={() => onChoose("emporter")}
          className="flex flex-col items-center gap-3 bg-white border border-black/[0.06] rounded-2xl py-9 hover:border-brand-orange/40 hover:shadow-md hover:-translate-y-0.5 transition-all"
        >
          <div className="w-12 h-12 rounded-xl bg-brand-basil/10 flex items-center justify-center">
            <ShoppingBag size={22} className="text-brand-basil" />
          </div>
          <span className="font-display font-semibold text-brand-dark">À emporter</span>
        </button>
      </div>
    </section>
  );
}
