import { useEffect, useState } from "react";
import { UtensilsCrossed, ShoppingBag, Check } from "lucide-react";

export default function KitchenTicket({ ticket, onReady }) {
  const [elapsed, setElapsed] = useState(Math.floor((Date.now() - ticket.createdAt) / 1000));

  useEffect(() => {
    const iv = setInterval(() => {
      setElapsed(Math.floor((Date.now() - ticket.createdAt) / 1000));
    }, 1000);
    return () => clearInterval(iv);
  }, [ticket.createdAt]);

  const isSurPlace = ticket.mode === "sur_place";
  const urgency = elapsed > 45 ? "urgent" : elapsed > 20 ? "watch" : "fresh";
  const accent = { fresh: "border-l-emerald-400", watch: "border-l-amber-400", urgent: "border-l-red-400" }[urgency];
  const timerColor = { fresh: "text-emerald-600", watch: "text-amber-600", urgent: "text-red-500" }[urgency];

  return (
    <div className={`animate-ticket-in bg-kitchen-card rounded-xl p-4 border border-kitchen-border border-l-4 ${accent}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-neutral-100">
          {isSurPlace ? <UtensilsCrossed size={13} /> : <ShoppingBag size={13} />}
          {isSurPlace ? `Table ${ticket.tableNumber}` : `À emporter #${ticket.orderNum}`}
        </span>
        <span className={`font-ticket text-xs font-bold ${timerColor}`}>{elapsed}s</span>
      </div>

      <p className="text-[11px] text-amber-300/80 font-semibold mb-3">{ticket.paymentLabel}</p>

      <div className="flex flex-col gap-2 mb-4">
        {ticket.items.map((it, i) => (
          <div key={i} className="border-t border-white/5 pt-2 first:border-t-0 first:pt-0">
            <p className="text-white text-[15px] font-semibold">
              {it.qty}x {it.name}
            </p>
            {(it.cuisson || it.supplements?.length > 0 || it.removals?.length > 0) && (
              <p className="text-[11px] text-neutral-400 mt-0.5">
                {it.cuisson}
                {it.supplements?.length > 0 && (
                  <span className="text-amber-400 font-bold"> +{it.supplements.join(", +")}</span>
                )}
                {it.removals?.length > 0 && (
                  <span className="text-red-400 font-bold uppercase"> {it.removals.join(", ")}</span>
                )}
              </p>
            )}
          </div>
        ))}
      </div>

      <button
        onClick={() => onReady(ticket.orderNum)}
        className="w-full flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold py-2.5 rounded-lg transition-colors"
      >
        <Check size={15} /> Prêt
      </button>
    </div>
  );
}
