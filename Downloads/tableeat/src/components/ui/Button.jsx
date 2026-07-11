const VARIANTS = {
  primary: "bg-brand-red text-white hover:bg-brand-red-dark active:scale-[0.98]",
  secondary: "bg-white text-brand-dark border-2 border-brand-orange hover:bg-orange-50 active:scale-[0.98]",
  dark: "bg-brand-dark text-white hover:bg-black active:scale-[0.98]",
  ghost: "bg-transparent text-brand-dark hover:bg-black/5 active:scale-[0.98]",
};

export default function Button({ children, variant = "primary", className = "", disabled, ...props }) {
  return (
    <button
      className={`font-display font-semibold rounded-2xl px-6 py-3.5 text-base transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100 ${VARIANTS[variant]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
