import { useEffect, useState } from "react";
import { CircleCheck } from "lucide-react";

export default function SuccessScreen({ orderNum, paymentLabel, onDone }) {
  const [seconds, setSeconds] = useState(8);

  useEffect(() => {
    const iv = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          clearInterval(iv);
          onDone();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(iv);
  }, [onDone]);

  return (
    <section className="max-w-lg mx-auto px-5 sm:px-8 py-20 sm:py-28 text-center animate-fade-up">
      <div className="w-16 h-16 rounded-full bg-brand-basil/10 flex items-center justify-center mx-auto mb-5">
        <CircleCheck size={30} className="text-brand-basil" />
      </div>
      <h2 className="font-display font-semibold text-2xl sm:text-3xl text-brand-dark">
        Commande envoyée en cuisine !
      </h2>
      <p className="font-display font-semibold text-xl text-brand-orange mt-3">
        Numéro de commande #{orderNum}
      </p>
      <p className="text-sm text-neutral-500 mt-1">{paymentLabel}</p>
      <p className="text-xs text-neutral-400 mt-6">Retour à l'accueil dans {seconds}s</p>
    </section>
  );
}
