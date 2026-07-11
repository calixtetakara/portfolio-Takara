import { useEffect, useState } from "react";
import { useOrders } from "../../context/OrderContext";
import KitchenTicket from "./KitchenTicket";

const BANNER_IMAGE = "https://loremflickr.com/1600/500/african,chef,cooking/all?lock=43";

const COLUMNS = [
  { key: "fresh", label: "À jour", max: 20, dot: "bg-emerald-500" },
  { key: "watch", label: "À surveiller", max: 45, dot: "bg-amber-500" },
  { key: "urgent", label: "Urgent", max: Infinity, dot: "bg-red-500" },
];

function urgencyOf(ticket, now) {
  const elapsed = Math.floor((now - ticket.createdAt) / 1000);
  if (elapsed > 45) return "urgent";
  if (elapsed > 20) return "watch";
  return "fresh";
}

export default function KitchenScreen() {
  const { tickets, markReady } = useOrders();
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const iv = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="min-h-screen bg-kitchen-bg pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6">
        <div className="relative rounded-2xl overflow-hidden h-36 sm:h-44 mb-6">
          <img
            src={BANNER_IMAGE}
            alt="Cuisinier en plein travail en cuisine"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-8">
            <h1 className="font-display font-semibold text-xl sm:text-2xl text-white leading-none">
              Écran cuisine
            </h1>
            <p className="text-sm text-white/80 mt-2">
              {tickets.length} commande{tickets.length > 1 ? "s" : ""} en cours
            </p>
          </div>
        </div>

        {tickets.length === 0 ? (
          <div className="text-center py-24 text-neutral-400">
            <p className="text-sm">En attente de commandes…</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-3 gap-5">
            {COLUMNS.map((col) => {
              const colTickets = tickets.filter((t) => urgencyOf(t, now) === col.key);
              return (
                <div key={col.key}>
                  <div className="flex items-center gap-2 mb-3 px-1">
                    <span className={`w-2 h-2 rounded-full ${col.dot}`} />
                    <span className="text-xs font-bold text-neutral-500 uppercase tracking-wide">{col.label}</span>
                    <span className="text-xs text-neutral-400">{colTickets.length}</span>
                  </div>
                  <div className="flex flex-col gap-3">
                    {colTickets.map((ticket) => (
                      <KitchenTicket key={ticket.orderNum} ticket={ticket} onReady={markReady} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}