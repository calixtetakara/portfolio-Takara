import { ArrowRight } from "lucide-react";
import heroImage from "../../assets/image1.jpeg";

const HERO_IMAGE = heroImage;

export default function WelcomeScreen({ onStart }) {
  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 py-6 sm:py-10">
      <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] sm:aspect-[16/9]">
        <img
          src={HERO_IMAGE}
          alt="Plat signature du restaurant"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 flex flex-col items-start gap-5">
          <h1 className="font-display font-semibold text-3xl sm:text-5xl text-white leading-tight tracking-tight max-w-md">
            Votre repas, en quelques clics.
          </h1>
          <button
            onClick={onStart}
            className="group inline-flex items-center gap-2 bg-white text-brand-dark font-display font-semibold px-6 py-3.5 rounded-2xl hover:bg-brand-cream transition-colors"
          >
            Commander maintenant
            <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}