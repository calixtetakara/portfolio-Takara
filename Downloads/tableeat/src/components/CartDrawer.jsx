import { X } from "lucide-react";
import CartPanel from "./CartPanel";

export default function CartDrawer({ open, onClose, onCheckout }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 lg:hidden">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-white shadow-2xl flex flex-col">
        <button
          onClick={onClose}
          aria-label="Fermer le panier"
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/5 flex items-center justify-center z-10"
        >
          <X size={16} />
        </button>
        <CartPanel
          onCheckout={() => {
            onClose();
            onCheckout();
          }}
        />
      </div>
    </div>
  );
}
