import { X } from "lucide-react";

export default function Modal({ children, onClose }) {
  return (
    <div
      className="fixed inset-0 bg-black/55 flex items-center justify-center z-50 p-4 animate-[fadeIn_0.2s_ease]"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl w-full max-w-md max-h-[90vh] overflow-y-auto relative shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Fermer"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center z-10 transition-colors"
        >
          <X size={16} />
        </button>
        {children}
      </div>
    </div>
  );
}
