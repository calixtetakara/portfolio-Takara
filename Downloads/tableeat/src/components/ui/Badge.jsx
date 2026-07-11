import { Flame, Leaf, TriangleAlert } from "lucide-react";

const TAG_CONFIG = {
  pimente: { label: "Pimenté", icon: Flame, cls: "bg-red-100 text-red-700" },
  vegetarien: { label: "Végétarien", icon: Leaf, cls: "bg-green-100 text-green-700" },
  allergene: { label: "Allergènes", icon: TriangleAlert, cls: "bg-amber-100 text-amber-800" },
};

export default function Badge({ tag }) {
  const config = TAG_CONFIG[tag];
  if (!config) return null;
  const Icon = config.icon;
  return (
    <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full ${config.cls}`}>
      <Icon size={11} strokeWidth={2.5} />
      {config.label}
    </span>
  );
}
