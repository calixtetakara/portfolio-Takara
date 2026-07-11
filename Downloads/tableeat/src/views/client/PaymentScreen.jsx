import { CreditCard, Receipt } from "lucide-react";
import { useCart } from "../../context/CartContext";

export default function PaymentScreen({ onChoose }) {
  const { totalPrice } = useCart();

  return (
    <section className="max-w-lg mx-auto px-5 sm:px-8 py-16 sm:py-24 animate-fade-up">
      <div className="text-center mb-8">
        <h2 className="font-display font-semibold text-2xl sm:text-3xl text-brand-dark">
          Comment souhaitez-vous régler ?
        </h2>
        <p className="font-display font-semibold text-3xl text-brand-orange mt-3">
          {totalPrice.toLocaleString("fr-FR")} FCFA
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => onChoose("card")}
          className="flex flex-col items-center gap-3 bg-white border border-black/[0.06] rounded-2xl py-8 hover:border-brand-orange/40 hover:shadow-md hover:-translate-y-0.5 transition-all"
        >
          <CreditCard size={26} className="text-brand-orange" />
          <span className="font-display font-semibold text-sm text-brand-dark text-center px-2">
            Carte bancaire
          </span>
        </button>
        <button
          onClick={() => onChoose("counter")}
          className="flex flex-col items-center gap-3 bg-white border border-black/[0.06] rounded-2xl py-8 hover:border-brand-orange/40 hover:shadow-md hover:-translate-y-0.5 transition-all"
        >
          <Receipt size={26} className="text-brand-orange" />
          <span className="font-display font-semibold text-sm text-brand-dark text-center px-2">
            Au comptoir
          </span>
        </button>
      </div>
    </section>
  );
}
