import { UtensilsCrossed, ShoppingBag } from "lucide-react";

export default function SiteHeader({ mode, tableNumber }) {
  return (
    <header className="sticky top-0 z-30 bg-brand-paper/90 backdrop-blur border-b border-black/[0.06]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-dark flex items-center justify-center">
            <UtensilsCrossed size={16} className="text-brand-yellow" />
          </div>
          <span className="font-display font-semibold text-lg text-brand-dark tracking-tight">TableEat</span>
        </div>

        {mode && (
          <span className="inline-flex items-center gap-1.5 bg-brand-dark/5 text-brand-dark text-xs font-semibold px-3 py-1.5 rounded-full">
            {mode === "sur_place" ? <UtensilsCrossed size={12} /> : <ShoppingBag size={12} />}
            {mode === "sur_place" ? `Table ${tableNumber}` : "À emporter"}
          </span>
        )}
      </div>
    </header>
  );
}
