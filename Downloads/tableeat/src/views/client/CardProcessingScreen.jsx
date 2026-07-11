export default function CardProcessingScreen() {
  return (
    <section className="max-w-lg mx-auto px-5 sm:px-8 py-24 flex flex-col items-center gap-4 text-center animate-fade-up">
      <div className="w-9 h-9 rounded-full border-[3px] border-neutral-200 border-t-brand-orange animate-spin" />
      <p className="font-display font-semibold text-brand-dark">Traitement du paiement en cours…</p>
    </section>
  );
}
