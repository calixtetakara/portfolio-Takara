import { useState } from "react";
import { Flame } from "lucide-react";
import Modal from "./ui/Modal";
import Badge from "./ui/Badge";
import Button from "./ui/Button";
import { CUISSON_OPTIONS, SUPPLEMENTS, REMOVALS } from "../data/menuData";
import { useCart } from "../context/CartContext";

export default function ProductModal({ item, onClose }) {
  const { addToCart } = useCart();
  const [cuisson, setCuisson] = useState(null);
  const [supplements, setSupplements] = useState([]);
  const [removals, setRemovals] = useState([]);

  const toggle = (arr, setArr, id) => {
    setArr(arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id]);
  };

  const total = item.price + supplements.reduce((a, id) => a + (SUPPLEMENTS.find((s) => s.id === id)?.price || 0), 0);
  const missingCuisson = item.needsCuisson && !cuisson;

  function handleAdd() {
    if (missingCuisson) return;
    addToCart(item, { cuisson, supplements, removals });
    onClose();
  }

  return (
    <Modal onClose={onClose}>
      <div className="h-40 w-full overflow-hidden rounded-t-3xl">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
      </div>

      <div className="p-5">
        <div className="flex flex-wrap gap-1.5 mb-2">
          {item.tags.map((tag) => (
            <Badge key={tag} tag={tag} />
          ))}
        </div>
        <h2 className="font-display font-bold text-xl text-brand-dark">{item.name}</h2>
        <p className="text-sm text-neutral-500 mt-1">{item.desc}</p>

        {item.needsCuisson && (
          <section className="mt-5">
            <div className="flex items-center gap-1.5 mb-2">
              <span className="text-sm font-semibold text-brand-dark">Cuisson</span>
              <span className="text-xs font-semibold text-brand-red">(obligatoire)</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {CUISSON_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  onClick={() => setCuisson(opt)}
                  className={`px-3.5 py-2 rounded-xl text-sm font-medium border-2 transition-colors ${
                    cuisson === opt
                      ? "bg-brand-red text-white border-brand-red"
                      : "bg-neutral-50 text-brand-dark border-neutral-200 hover:border-brand-red/40"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </section>
        )}

        <section className="mt-5">
          <span className="text-sm font-semibold text-brand-dark">Suppléments payants</span>
          <div className="flex flex-wrap gap-2 mt-2">
            {SUPPLEMENTS.map((s) => (
              <button
                key={s.id}
                onClick={() => toggle(supplements, setSupplements, s.id)}
                className={`px-3.5 py-2 rounded-xl text-sm font-medium border-2 transition-colors ${
                  supplements.includes(s.id)
                    ? "bg-brand-orange text-white border-brand-orange"
                    : "bg-neutral-50 text-brand-dark border-neutral-200 hover:border-brand-orange/40"
                }`}
              >
                {s.name} <span className="opacity-80">+{s.price.toLocaleString("fr-FR")}F</span>
              </button>
            ))}
          </div>
        </section>

        <section className="mt-5">
          <span className="text-sm font-semibold text-brand-dark">Retrait d'ingrédients</span>
          <div className="flex flex-wrap gap-2 mt-2">
            {REMOVALS.map((r) => (
              <button
                key={r.id}
                onClick={() => toggle(removals, setRemovals, r.id)}
                className={`px-3.5 py-2 rounded-xl text-sm font-medium border-2 transition-colors ${
                  removals.includes(r.id)
                    ? "bg-brand-dark text-white border-brand-dark"
                    : "bg-neutral-50 text-brand-dark border-neutral-200 hover:border-brand-dark/30"
                }`}
              >
                {r.name}
              </button>
            ))}
          </div>
        </section>

        <Button onClick={handleAdd} disabled={missingCuisson} className="w-full mt-6 flex items-center justify-center gap-2">
          {missingCuisson ? (
            <>
              <Flame size={16} /> Choisissez une cuisson
            </>
          ) : (
            `Ajouter au panier — ${total.toLocaleString("fr-FR")} FCFA`
          )}
        </Button>
      </div>
    </Modal>
  );
}
