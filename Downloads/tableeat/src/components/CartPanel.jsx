import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import Button from "./ui/Button";

export default function CartPanel({ onCheckout }) {
  const { cart, updateQty, removeLine, totalPrice } = useCart();

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 py-4 border-b border-black/[0.06]">
        <h3 className="font-display font-semibold text-brand-dark flex items-center gap-2">
          <ShoppingBag size={16} /> Votre panier
        </h3>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-2.5">
        {cart.length === 0 && (
          <p className="text-sm text-neutral-400 text-center mt-10">Votre panier est vide.</p>
        )}
        {cart.map((line) => (
          <div key={line.lineId} className="bg-neutral-50 rounded-xl p-2.5 flex gap-2.5">
            <img src={line.image} alt={line.name} className="w-14 h-14 rounded-lg object-cover shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start gap-1">
                <p className="text-sm font-semibold text-brand-dark truncate">{line.name}</p>
                <button
                  onClick={() => removeLine(line.lineId)}
                  aria-label="Supprimer"
                  className="text-neutral-400 hover:text-brand-red shrink-0"
                >
                  <Trash2 size={14} />
                </button>
              </div>
              {(line.cuisson || line.supplements.length > 0 || line.removals.length > 0) && (
                <p className="text-[11px] text-neutral-500 mt-0.5 truncate">
                  {[line.cuisson, ...line.supplements.map((s) => `+${s}`), ...line.removals].filter(Boolean).join(" · ")}
                </p>
              )}
              <div className="flex items-center justify-between mt-1.5">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQty(line.lineId, -1)}
                    className="w-6 h-6 rounded-lg bg-white border border-black/10 flex items-center justify-center"
                  >
                    <Minus size={11} />
                  </button>
                  <span className="text-xs font-semibold w-4 text-center">{line.qty}</span>
                  <button
                    onClick={() => updateQty(line.lineId, 1)}
                    className="w-6 h-6 rounded-lg bg-white border border-black/10 flex items-center justify-center"
                  >
                    <Plus size={11} />
                  </button>
                </div>
                <span className="text-xs font-bold text-brand-orange">
                  {(line.unitPrice * line.qty).toLocaleString("fr-FR")} F
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="px-5 py-4 border-t border-black/[0.06]">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-semibold text-neutral-500">Total</span>
          <span className="font-display font-semibold text-xl text-brand-dark">
            {totalPrice.toLocaleString("fr-FR")} FCFA
          </span>
        </div>
        <Button onClick={onCheckout} disabled={cart.length === 0} className="w-full">
          Valider la commande
        </Button>
      </div>
    </div>
  );
}
