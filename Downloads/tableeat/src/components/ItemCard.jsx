import { Plus, SlidersHorizontal } from "lucide-react";
import Badge from "./ui/Badge";

export default function ItemCard({ item, onSelect }) {
  return (
    <button
      onClick={() => onSelect(item)}
      className="group text-left bg-white rounded-2xl overflow-hidden border border-black/5 hover:border-brand-orange/40 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex flex-col"
    >
      <div className="relative h-32 sm:h-36 overflow-hidden bg-brand-yellow/20">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 left-2 flex flex-wrap gap-1 max-w-[85%]">
          {item.tags.map((tag) => (
            <Badge key={tag} tag={tag} />
          ))}
        </div>
      </div>

      <div className="p-3 flex flex-col gap-1 flex-1">
        <h3 className="font-display font-semibold text-brand-dark text-[15px] leading-tight">{item.name}</h3>
        <p className="text-xs text-neutral-500 line-clamp-2 flex-1">{item.desc}</p>

        <div className="flex items-center justify-between mt-2">
          <span className="font-display font-bold text-brand-orange text-[15px]">
            {item.price.toLocaleString("fr-FR")} FCFA
          </span>
          <span className="flex items-center gap-1 bg-brand-red text-white text-xs font-semibold px-3 py-1.5 rounded-full group-hover:bg-brand-red-dark transition-colors">
            {item.customizable ? <SlidersHorizontal size={13} /> : <Plus size={13} />}
            {item.customizable ? "Personnaliser" : "Ajouter"}
          </span>
        </div>
      </div>
    </button>
  );
}
